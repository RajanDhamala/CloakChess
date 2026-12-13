import { useEffect, useState } from 'react';
import {Award,Badge,Check,ChevronDown,ChevronUp,Eye,EyeOff,Globe,Image as ImageIcon,Info,RefreshCw,Save,
  Settings,Shield,User,Wifi,X} from 'lucide-react';

const CHESS_TITLES = ['GM','WGM','IM','WIM', 'FM','WFM', 'NM','CM','WCM', 'WNM'];

const DEFAULT_PLAYER = {
  username: 'MagnusCarlsen',
  rating: '2917',
  profilePic: 'https://images.chesscomfiles.com/uploads/v1/user/3889224.121e2094.160x160o.7e81e6058f8d@2x.jpg',
  title: 'GM'
};

const STORAGE_DEFAULTS = {
  CLOAKCHESS_ENABLED: true,
  STRICT_MODE: false,
  HIDE_RATING: false,
  HIDE_USERNAME: false,
  HIDE_PROFILE_PIC: false,
  HIDE_TITLE: false,
  HIDE_COUNTRY: false,
  HIDE_CONNECTION: false,
  RANDOMIZE_ENABLED: true,
  CUSTOM_PLAYER_ENABLED: false,
  CUSTOM_PLAYER: null,
  ...DEFAULT_PLAYER
};

const PRIVACY_CONTROLS = [
  {
    key: 'STRICT_MODE',
    label: 'Hide All Opponent Details',
    icon: Shield
  },
  {
    key: 'HIDE_RATING',
    label: 'Hide Ratings',
    icon: Award
  },
  {
    key: 'HIDE_USERNAME',
    label: 'Hide Usernames',
    icon: User
  },
  {
    key: 'HIDE_PROFILE_PIC',
    label: 'Hide Profile Pictures',
    icon: ImageIcon
  },
  {
    key: 'HIDE_TITLE',
    label: 'Hide Titles',
    icon: Badge
  },
  {
    key: 'HIDE_COUNTRY',
    label: 'Hide Countries',
    icon: Globe
  },
  {
    key: 'HIDE_CONNECTION',
    label: 'Hide Connections',
    icon: Wifi
  }
];

function isValidProfilePicture(value) {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function parseLocalValue(rawValue, fallbackValue) {
  if (rawValue === null) {
    return fallbackValue;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    return rawValue;
  }
}

async function readSettings() {
  if (globalThis.chrome?.storage?.local) {
    return chrome.storage.local.get(STORAGE_DEFAULTS);
  }

  const entries = Object.entries(STORAGE_DEFAULTS).map(([key, fallbackValue]) => {
    const storedValue = localStorage.getItem(key);
    return [key, parseLocalValue(storedValue, fallbackValue)];
  });
  return Object.fromEntries(entries);
}

async function writeSettings(values) {
  if (globalThis.chrome?.storage?.local) {
    await chrome.storage.local.set(values);
    return;
  }

  for (const [key, value] of Object.entries(values)) {
    const storedValue = typeof value === 'string'
      ? value
      : JSON.stringify(value);
    localStorage.setItem(key, storedValue);
  }
}

function normalizePlayer(settings) {
  const nestedPlayer = settings.CUSTOM_PLAYER || {};
  const rawRating = Number(nestedPlayer.rating || settings.rating);
  const rating = Number.isFinite(rawRating)
    ? Math.min(3000, Math.max(1000, Math.round(rawRating)))
    : Number(DEFAULT_PLAYER.rating);
  const profilePic = nestedPlayer.profilePic || settings.profilePic;
  const title = nestedPlayer.title || settings.title;

  return {
    username: String(
      nestedPlayer.username || settings.username || DEFAULT_PLAYER.username
    ).slice(0, 32),
    rating: String(rating),
    profilePic: isValidProfilePicture(profilePic)
      ? profilePic
      : DEFAULT_PLAYER.profilePic,
    title: CHESS_TITLES.includes(title) ? title : DEFAULT_PLAYER.title
  };
}

function validatePlayer(player) {
  if (!player.username.trim()) {
    return 'Username cannot be empty.';
  }

  const rating = Number(player.rating);
  if (!Number.isFinite(rating) || rating < 1000 || rating > 3000) {
    return 'Rating must be between 1000 and 3000.';
  }

  if (!isValidProfilePicture(player.profilePic)) {
    return 'Use a complete HTTPS image URL.';
  }

  if (!CHESS_TITLES.includes(player.title)) {
    return 'Choose a valid chess title.';
  }

  return '';
}

function sendRandomizeCommand() {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.tabs) {
      resolve(false);
      return;
    }

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTabId = tabs[0]?.id;
      if (!activeTabId || chrome.runtime.lastError) {
        resolve(false);
        return;
      }

      chrome.tabs.sendMessage(
        activeTabId,
        { action: 'ASSIGN_RANDOM_PLAYER' },
        (response) => {
          if (chrome.runtime.lastError || response?.status !== 'success') {
            resolve(false);
            return;
          }
          resolve(true);
        }
      );
    });
  });
}

function ExtensionPopup() {
  const [settings, setSettings] = useState(STORAGE_DEFAULTS);
  const [customPlayer, setCustomPlayer] = useState(DEFAULT_PLAYER);
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [saveConfirmation, setSaveConfirmation] = useState(false);
  const [isRandomizing, setIsRandomizing] = useState(false);
  const [formError, setFormError] = useState('');
  const [commandError, setCommandError] = useState('');

  useEffect(() => {
    let popupIsOpen = true;

    readSettings()
      .then((storedSettings) => {
        if (!popupIsOpen) {
          return;
        }

        setSettings({ ...STORAGE_DEFAULTS, ...storedSettings });
        setCustomPlayer(normalizePlayer(storedSettings));
      })
      .catch((error) => {
        console.error('CloakChess failed to load settings:', error);
        if (popupIsOpen) {
          setCommandError('Could not load extension settings.');
        }
      });

    return () => {
      popupIsOpen = false;
    };
  }, []);

  async function toggleSetting(key) {
    const nextValue = !settings[key];
    const changes = { [key]: nextValue };

    if (key === 'RANDOMIZE_ENABLED' && nextValue) {
      changes.CUSTOM_PLAYER_ENABLED = false;
    }

    setSettings((currentSettings) => ({
      ...currentSettings,
      ...changes
    }));
    setCommandError('');

    try {
      // Content scripts listen to storage changes, so one write updates every
      // open Chess.com tab without duplicate tab messages.
      await writeSettings(changes);
    } catch (error) {
      console.error('CloakChess failed to save a toggle:', error);
      setSettings((currentSettings) => ({
        ...currentSettings,
        [key]: !nextValue
      }));
      setCommandError('Could not save this setting.');
    }
  }

  function changePlayerField(field, value) {
    const nextPlayer = {
      ...customPlayer,
      [field]: value
    };
    setCustomPlayer(nextPlayer);
    setFormError(validatePlayer(nextPlayer));
  }

  async function saveCustomPlayer(player) {
    const validationError = validatePlayer(player);
    if (validationError) {
      setFormError(validationError);
      return false;
    }

    const normalizedPlayer = {
      ...player,
      username: player.username.trim(),
      rating: String(Math.round(Number(player.rating)))
    };
    const changes = {
      ...normalizedPlayer,
      CUSTOM_PLAYER: normalizedPlayer,
      CUSTOM_PLAYER_ENABLED: true,
      RANDOMIZE_ENABLED: false
    };

    try {
      await writeSettings(changes);
      setCustomPlayer(normalizedPlayer);
      setSettings((currentSettings) => ({
        ...currentSettings,
        ...changes
      }));
      setFormError('');
      return true;
    } catch (error) {
      console.error('CloakChess failed to save the custom player:', error);
      setFormError('Could not save replacement settings.');
      return false;
    }
  }

  async function selectTitle(title) {
    const nextPlayer = { ...customPlayer, title };
    setCustomPlayer(nextPlayer);
    await saveCustomPlayer(nextPlayer);
  }

  async function handleSaveChanges() {
    const saved = await saveCustomPlayer(customPlayer);
    if (!saved) {
      return;
    }

    setSaveConfirmation(true);
    window.setTimeout(() => {
      setSaveConfirmation(false);
    }, 2000);
  }

  async function triggerRandomPlayer() {
    setIsRandomizing(true);
    setCommandError('');

    try {
      await writeSettings({ CUSTOM_PLAYER_ENABLED: false });
      setSettings((currentSettings) => ({
        ...currentSettings,
        CUSTOM_PLAYER_ENABLED: false
      }));

      const commandWasSent = await sendRandomizeCommand();
      if (!commandWasSent) {
        setCommandError('Open a Chess.com game before randomizing.');
      }
    } catch (error) {
      console.error('CloakChess failed to randomize the player:', error);
      setCommandError('Could not randomize the opponent.');
    } finally {
      window.setTimeout(() => {
        setIsRandomizing(false);
      }, 500);
    }
  }

  return (
    <div className="cloakchess-popup flex max-h-[590px] w-[320px] flex-col overflow-x-hidden overflow-y-auto rounded-xl border border-slate-200/80 bg-white shadow-lg">
      <div className="sticky top-0 z-10 flex items-center border-b border-blue-800 bg-blue-700 p-3 text-white">
        <img
          src="/icons/icon-128.png"
          alt=""
          className="mr-2 h-8 w-8 rounded-lg bg-white/95 p-0.5 ring-1 ring-white/40 shadow-sm"
        />
        <h1 className="text-base font-bold">CloakChess</h1>
      </div>

      <div className="flex flex-col p-3 bg-white">
        <div className="mb-4">
          <div className="text-sm font-medium text-gray-700 mb-2">
            Chess Title
          </div>
          <div className="grid grid-cols-5 gap-1">
            {CHESS_TITLES.map((chessTitle) => (
              <button
                key={chessTitle}
                className={`py-1 px-2 text-xs font-bold rounded-md transition-all ${
                  customPlayer.title === chessTitle
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => selectTitle(chessTitle)}
              >
                {chessTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 p-2 bg-gray-50 rounded-lg border border-gray-200">
          <Toggle
            label="Enable CloakChess"
            icon={settings.CLOAKCHESS_ENABLED
              ? <EyeOff size={16} className="mr-2 text-blue-600" />
              : <Eye size={16} className="mr-2 text-gray-600" />}
            state={settings.CLOAKCHESS_ENABLED}
            onToggle={() => toggleSetting('CLOAKCHESS_ENABLED')}
            primary
          />
          <p className="px-1 pb-1 text-[10px] leading-4 text-gray-500">
            Turn off to restore the original player details.
          </p>
        </div>

        <div className="space-y-2">
          {PRIVACY_CONTROLS.map(({ key, label, icon: Icon }) => (
            <Toggle
              key={key}
              label={label}
              icon={<Icon size={14} className="mr-2 text-gray-500" />}
              state={settings[key]}
              onToggle={() => toggleSetting(key)}
            />
          ))}

          <Toggle
            label="Auto-Randomize Players"
            icon={<RefreshCw size={14} className="mr-2 text-gray-500" />}
            state={settings.RANDOMIZE_ENABLED}
            onToggle={() => toggleSetting('RANDOMIZE_ENABLED')}
          />
        </div>

        <button
          onClick={triggerRandomPlayer}
          className="mt-3 flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded transition-colors duration-200 relative overflow-hidden disabled:opacity-70"
          disabled={isRandomizing}
        >
          <RefreshCw
            size={14}
            className={`mr-2 ${isRandomizing ? 'animate-spin' : ''}`}
          />
          Randomize Opponent Now
        </button>

        {commandError && (
          <p className="mt-2 text-xs text-red-600">{commandError}</p>
        )}

        <button
          onClick={() => setShowSettings((isOpen) => !isOpen)}
          className="mt-4 flex items-center justify-between w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors duration-200"
        >
          <span className="flex items-center">
            <Settings size={14} className="mr-2" />
            Replacement Settings
          </span>
          {showSettings ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showSettings && (
          <div className="mt-4 p-4 space-y-4 bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="cloakchess-username"
              >
                Username
              </label>
              <input
                id="cloakchess-username"
                type="text"
                className="mt-1 p-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={customPlayer.username}
                maxLength={32}
                onChange={(event) => {
                  changePlayerField('username', event.target.value);
                }}
                placeholder="Enter username"
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="cloakchess-rating"
              >
                Rating: {customPlayer.rating}
              </label>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500 mr-2">1000</span>
                <input
                  id="cloakchess-rating"
                  type="range"
                  min="1000"
                  max="3000"
                  step="1"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  value={customPlayer.rating}
                  onChange={(event) => {
                    changePlayerField('rating', event.target.value);
                  }}
                />
                <span className="text-xs text-gray-500 ml-2">3000</span>
              </div>
            </div>

            <div>
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="cloakchess-avatar"
              >
                Avatar URL
              </label>
              <input
                id="cloakchess-avatar"
                type="url"
                className="mt-1 p-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={customPlayer.profilePic}
                maxLength={2048}
                onChange={(event) => {
                  changePlayerField('profilePic', event.target.value);
                }}
                aria-invalid={!isValidProfilePicture(customPlayer.profilePic)}
                placeholder="https://..."
              />
            </div>

            {formError && (
              <p className="text-xs text-red-600">{formError}</p>
            )}

            <button
              onClick={handleSaveChanges}
              className="mt-4 w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors duration-200 disabled:opacity-70"
              disabled={saveConfirmation || Boolean(formError)}
            >
              <span className="flex items-center justify-center">
                {saveConfirmation ? (
                  <>
                    <Check size={14} className="mr-1" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save size={14} className="mr-1" />
                    Save Changes
                  </>
                )}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between p-2 bg-gray-50 border-t border-gray-200">
        <button
          onClick={() => setShowAbout(true)}
          className="flex items-center px-2 py-1 text-xs font-medium text-blue-700 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors duration-200"
        >
          <Info size={12} className="mr-1" />
          About
        </button>
      </div>

      {showAbout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 relative">
            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close About dialog"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold mb-4 flex items-center text-blue-700">
              <Shield className="mr-2" size={20} />
              CloakChess
            </h2>

            <p className="text-gray-600 mb-4">
              CloakChess reduces anxiety and bias by hiding or replacing
              opponent ratings, usernames, titles, countries, connections,
              and profile pictures.
            </p>

            <h3 className="font-semibold text-gray-800 mb-2">Features:</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <Award className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Hide ratings and focus on the position</span>
              </li>
              <li className="flex items-start">
                <User className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Hide usernames or show a replacement name</span>
              </li>
              <li className="flex items-start">
                <ImageIcon className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Hide or replace profile pictures</span>
              </li>
              <li className="flex items-start">
                <Settings className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Use a custom or randomized replacement identity</span>
              </li>
            </ul>

            <p className="mt-4 text-xs text-gray-700">
              Chess.com restricts unauthorized site modifications. For ratings
              alone, use “Hide ratings during the game” in Chess.com’s Play settings.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function Toggle({ label, icon, state, onToggle, primary = false }) {
  const labelSize = primary ? 'text-sm' : 'text-xs';
  const labelColor = primary ? 'text-gray-800' : 'text-gray-700';
  const activeColor = primary
    ? 'peer-checked:bg-blue-600'
    : 'peer-checked:bg-blue-500';

  return (
    <label
      className={`flex items-center justify-between py-2 px-1 cursor-pointer ${
        primary ? 'font-medium' : ''
      }`}
    >
      <span className="flex items-center">
        {icon}
        <span className={`${labelSize} ${labelColor}`}>{label}</span>
      </span>
      <span className="relative inline-flex items-center">
        <input
          type="checkbox"
          aria-label={label}
          className="sr-only peer"
          checked={state}
          onChange={onToggle}
        />
        <span
          className={`w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all ${activeColor}`}
        />
      </span>
    </label>
  );
}

export default ExtensionPopup;
