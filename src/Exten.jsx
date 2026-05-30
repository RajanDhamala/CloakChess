import { useState, useEffect } from 'react';
import {
  Settings, Info, Shield, Award, User, Image, ChevronDown, ChevronUp,
  Eye, EyeOff, Save, Check, RefreshCw, X, Badge, Globe, Wifi
} from 'lucide-react';

const storageDefaults = {
  STRICT_MODE: false,
  HIDE_RATING: false,
  HIDE_USERNAME: false,
  HIDE_PROFILE_PIC: false,
  HIDE_TITLE: false,
  HIDE_COUNTRY: false,
  HIDE_CONNECTION: false,
  RANDOMIZE_ENABLED: true,
  CUSTOM_PLAYER_ENABLED: false,
  username: 'MagnusCarlsen',
  rating: '2917',
  profilePic: 'https://images.chesscomfiles.com/uploads/v1/user/3889224.121e2094.160x160o.7e81e6058f8d@2x.jpg',
  title: 'GM'
};

function Extern() {
  const [hideAll, setHideAll] = useState(false);
  const [hideRatings, setHideRatings] = useState(false);
  const [hideUsernames, setHideUsernames] = useState(false);
  const [hideProfilePics, setHideProfilePics] = useState(false);
  const [hideTitles, setHideTitles] = useState(false);
  const [hideCountries, setHideCountries] = useState(false);
  const [hideConnections, setHideConnections] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [saveConfirmation, setSaveConfirmation] = useState(false);
  const [randomizeEnabled, setRandomizeEnabled] = useState(true);
  const [showAbout, setShowAbout] = useState(false);
  const [isRandomizing, setIsRandomizing] = useState(false);

  const [username, setUsername] = useState('');
  const [rating, setRating] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [title, setTitle] = useState('');

  const chessTitles = ['GM', 'WGM', 'IM', 'WIM', 'FM', 'WFM', 'NM', 'CM', 'WCM', 'WNM'];

  const saveSetting = (key, value) => {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    globalThis.chrome?.storage?.local?.set({ [key]: value })?.catch?.(console.error);
  };

  const saveSettings = (values) => {
    Object.entries(values).forEach(([key, value]) => {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    });
    globalThis.chrome?.storage?.local?.set(values)?.catch?.(console.error);
  };

  const sendMessageToContent = (action, value) => {
    globalThis.chrome?.tabs?.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, { action, value }, () => {
          if (globalThis.chrome?.runtime?.lastError) {
            console.warn('CloakChess content script is not available on this tab.');
          }
        });
      }
    });
  };

  const handleToggle = (state, setter, actionType) => {
    const newValue = !state;
    setter(newValue);

    if (actionType === 'RANDOMIZE_ENABLED' && newValue) {
      saveSettings({ RANDOMIZE_ENABLED: true, CUSTOM_PLAYER_ENABLED: false });
    } else {
      saveSetting(actionType, newValue);
    }

    sendMessageToContent(actionType, newValue);
  };

  const handleInputChange = (e, setter, localStorageKey) => {
    const value = e.target.value;
    setter(value);
    setRandomizeEnabled(false);
    saveSettings({
      [localStorageKey]: value,
      CUSTOM_PLAYER_ENABLED: true,
      RANDOMIZE_ENABLED: false
    });
    const action = localStorageKey === 'profilePic' ? 'UPDATE_PROFILE_PIC' : `UPDATE_${localStorageKey.toUpperCase()}`;
    sendMessageToContent(action, value);
  };

  const handleTitleChange = (newTitle) => {
    setTitle(newTitle);
    setRandomizeEnabled(false);
    saveSettings({
      title: newTitle,
      CUSTOM_PLAYER_ENABLED: true,
      RANDOMIZE_ENABLED: false
    });
    sendMessageToContent('UPDATE_TITLE', newTitle);
  };

  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  const handleSaveChanges = () => {
    setRandomizeEnabled(false);
    saveSettings({
      username,
      rating,
      profilePic,
      title,
      CUSTOM_PLAYER_ENABLED: true,
      RANDOMIZE_ENABLED: false
    });

    sendMessageToContent('UPDATE_USER_DATA', { username, rating, profilePic, title });

    setSaveConfirmation(true);
    setTimeout(() => setSaveConfirmation(false), 2000);
  };

  const triggerRandomPlayer = () => {
    setIsRandomizing(true);
    saveSetting('CUSTOM_PLAYER_ENABLED', false);
    sendMessageToContent('ASSIGN_RANDOM_PLAYER', true);
    setTimeout(() => setIsRandomizing(false), 1000);
  };

  useEffect(() => {
    const localStorageValues = Object.fromEntries(
      Object.keys(storageDefaults).map((key) => {
        const value = localStorage.getItem(key);
        if (value === null) return [key, storageDefaults[key]];
        if (value === 'true') return [key, true];
        if (value === 'false') return [key, false];
        return [key, value];
      })
    );

    const applySettings = (settings) => {
      setHideAll(Boolean(settings.STRICT_MODE));
      setHideRatings(Boolean(settings.HIDE_RATING));
      setHideUsernames(Boolean(settings.HIDE_USERNAME));
      setHideProfilePics(Boolean(settings.HIDE_PROFILE_PIC));
      setHideTitles(Boolean(settings.HIDE_TITLE));
      setHideCountries(Boolean(settings.HIDE_COUNTRY));
      setHideConnections(Boolean(settings.HIDE_CONNECTION));
      setRandomizeEnabled(settings.RANDOMIZE_ENABLED !== false);
      setUsername(settings.username || storageDefaults.username);
      setRating(settings.rating || storageDefaults.rating);
      setProfilePic(settings.profilePic || storageDefaults.profilePic);
      setTitle(settings.title || storageDefaults.title);
    };

    applySettings(localStorageValues);

    globalThis.chrome?.storage?.local
      ?.get({ ...storageDefaults, ...localStorageValues })
      ?.then((settings) => {
        applySettings(settings);
        saveSettings(settings);
      })
      ?.catch?.(console.error);
  }, []);

  return (
    <div className="flex flex-col w-[300px] overflow-hidden rounded-lg shadow-lg relative">
      <div className="flex items-center p-3 bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
        <Shield className="mr-2" size={18} />
        <h1 className="text-base font-bold">CloakChess</h1>
      </div>

      <div className="flex flex-col p-3 bg-white">
        <div className="mb-4">
          <div className="text-sm font-medium text-gray-700 mb-2">Chess Title</div>
          <div className="grid grid-cols-5 gap-1">
            {chessTitles.map((chessTitle) => (
              <button
                key={chessTitle}
                className={`py-1 px-2 text-xs font-bold rounded-md transition-all ${title === chessTitle ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                onClick={() => handleTitleChange(chessTitle)}
              >
                {chessTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 p-2 bg-gray-50 rounded-lg border border-gray-200">
          <Toggle
            label="Enable CloakChess"
            icon={hideAll ? <EyeOff size={16} className="mr-2 text-blue-600" /> : <Eye size={16} className="mr-2 text-gray-600" />}
            state={hideAll}
            onToggle={() => handleToggle(hideAll, setHideAll, 'STRICT_MODE')}
            primary={true}
          />
        </div>

        <div className="space-y-2">
          <Toggle
            label="Anonymize Ratings"
            icon={<Award size={14} className="mr-2 text-gray-500" />}
            state={hideRatings}
            onToggle={() => handleToggle(hideRatings, setHideRatings, 'HIDE_RATING')}
          />
          <Toggle
            label="Anonymize Usernames"
            icon={<User size={14} className="mr-2 text-gray-500" />}
            state={hideUsernames}
            onToggle={() => handleToggle(hideUsernames, setHideUsernames, 'HIDE_USERNAME')}
          />
          <Toggle
            label="Anonymize Profile Pictures"
            icon={<Image size={14} className="mr-2 text-gray-500" />}
            state={hideProfilePics}
            onToggle={() => handleToggle(hideProfilePics, setHideProfilePics, 'HIDE_PROFILE_PIC')}
          />
          <Toggle
            label="Hide Titles"
            icon={<Badge size={14} className="mr-2 text-gray-500" />}
            state={hideTitles}
            onToggle={() => handleToggle(hideTitles, setHideTitles, 'HIDE_TITLE')}
          />
          <Toggle
            label="Hide Countries"
            icon={<Globe size={14} className="mr-2 text-gray-500" />}
            state={hideCountries}
            onToggle={() => handleToggle(hideCountries, setHideCountries, 'HIDE_COUNTRY')}
          />
          <Toggle
            label="Hide Connections"
            icon={<Wifi size={14} className="mr-2 text-gray-500" />}
            state={hideConnections}
            onToggle={() => handleToggle(hideConnections, setHideConnections, 'HIDE_CONNECTION')}
          />
          <Toggle
            label="Auto-Randomize Players"
            icon={<RefreshCw size={14} className="mr-2 text-gray-500" />}
            state={randomizeEnabled}
            onToggle={() => handleToggle(randomizeEnabled, setRandomizeEnabled, 'RANDOMIZE_ENABLED')}
          />
        </div>

        <button
          onClick={triggerRandomPlayer}
          className="mt-3 flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded transition-colors duration-200 relative overflow-hidden"
          disabled={isRandomizing}
        >
          <RefreshCw 
            size={14} 
            className={`mr-2 ${isRandomizing ? 'animate-spin' : ''}`}
          />
          Randomize Opponent Now
        </button>

        <button
          onClick={toggleSettings}
          className="mt-4 flex items-center justify-between w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors duration-200"
        >
          <div className="flex items-center">
            <Settings size={14} className="mr-2" />
            <span>Replacement Settings</span>
          </div>
          {showSettings ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showSettings && (
          <div className="mt-4 p-4 space-y-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input
                type="text"
                className="mt-1 p-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={username}
                onChange={(e) => handleInputChange(e, setUsername, 'username')}
                placeholder="Enter username"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700">Rating: {rating}</label>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500 mr-2">1000</span>
                <input
                  type="range"
                  min="1000"
                  max="3000"
                  step="1"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  value={rating}
                  onChange={(e) => handleInputChange(e, setRating, 'rating')}
                />
                <span className="text-xs text-gray-500 ml-2">3000</span>
              </div>
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700">Avatar URL</label>
              <input
                type="url"
                className="mt-1 p-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={profilePic}
                onChange={(e) => handleInputChange(e, setProfilePic, 'profilePic')}
                placeholder="https://..."
              />
            </div>

          
            <button
              onClick={handleSaveChanges}
              className="mt-4 w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors duration-200 relative"
              disabled={saveConfirmation}
            >
              <div className="flex items-center justify-center">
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
              </div>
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

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 relative">
            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
            
            <h2 className="text-xl font-bold mb-4 flex items-center text-blue-700">
              <Shield className="mr-2" size={20} />
              CloakChess
            </h2>
            
            <p className="text-gray-600 mb-4">
              This extension helps reduce anxiety and bias in online chess by hiding opponent ratings, usernames, titles, countries, connections, and profile pictures.
            </p>

            <h3 className="font-semibold text-gray-800 mb-2">Features:</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <Award className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Hide ratings to focus on the game, not the numbers</span>
              </li>
              <li className="flex items-start">
                <User className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Anonymize usernames to prevent prejudice</span>
              </li>
              <li className="flex items-start">
                <Image className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Replace profile pictures for distraction-free play</span>
              </li>
              <li className="flex items-start">
                <Settings className="mr-2 mt-1 w-4 h-4 text-blue-600" />
                <span>Customize replacement information</span>
              </li>
            </ul>

            <p className="mt-4 text-sm text-gray-700 font-medium italic">
              Play chess based on moves, not reputations!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const Toggle = ({ label, icon, state, onToggle, primary = false }) => (
  <div className={`flex items-center justify-between py-2 px-1 ${primary ? 'font-medium' : ''}`}>
    <div className="flex items-center">
      {icon}
      <span className={`${primary ? 'text-sm' : 'text-xs'} ${primary ? 'text-gray-800' : 'text-gray-700'}`}>{label}</span>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" checked={state} onChange={onToggle} />
      <div className={`w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all ${primary ? 'peer-checked:bg-blue-600' : 'peer-checked:bg-blue-500'}`}></div>
    </label>
  </div>
);

export default Extern;
