(() => {
  if (window.__cloakChessLoaded) {
    window.__cloakChessRefresh?.();
    return;
  }
  window.__cloakChessLoaded = true;

  let isExtensionUpdate = false;
  let observer;
  let currentGameId = null;
  let lastExtensionValues = {
    username: null,
    rating: null,
    profilePic: null,
    title: null,
    countryClass: null
  };

  let toggleStates = {
    enabled: true,
    hideRating: false,
    hideUsername: false,
    hideProfilePic: false,
    hideTitle: false,
    hideCountry: false,
    hideConnection: false,
    strictMode: false,
    randomizeEnabled: true,
    customPlayerEnabled: false
  };

  const randomUser = [
    {
      "username": "MagnusCarlsen",
      "rating": "2862",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/3889224.121e2094.160x160o.7e81e6058f8d@2x.jpg",
      "countryClass": "country-no"
    },
    {
      "username": "Hikaru",
      "rating": "2835",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/15448422.88c010c1.160x160o.7039375695f4@2x.png",
      "countryClass": "country-us"
    },
    {
      "username": "Firouzja2003",
      "rating": "2804",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/42022994.2c7a0722.160x160o.f194f0d76298@2x.jpg",
      "countryClass": "country-fr"
    },
    {
      "username": "FabianoCaruana",
      "rating": "2782",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/11177810.9dfc8d31.160x160o.ee6c5decac51@2x.png",
      "countryClass": "country-us"
    },
    {
      "username": "AnishGiri",
      "rating": "2768",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/22252178.d8dff8c3.160x160o.6ae41f5e3fe0@2x.jpeg",
      "countryClass": "country-nl"
    },
    {
      "username": "DingLiren",
      "rating": "2791",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/55459850.9ab17dd9.160x160o.27df38a67b97@2x.png",
      "countryClass": "country-cn"
    },
    {
      "username": "GMWSO",
      "rating": "2765",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/30366824.22d6b1f8.160x160o.34f79619ff1a@2x.jpg",
      "countryClass": "country-ru"
    },
    {
      "username": "LyonBeast",
      "rating": "2752",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/17306408.203effc9.160x160o.fb83583d9c4a@2x.jpg",
      "countryClass": "country-fr"
    }, {
      "username": "DanielNaroditsky",
      "rating": "2647",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/1715324.840b7522.160x160o.cbbd060209c6@2x.jpg",
      "countryClass": "country-us"
    }, {
      "username": "Juwen",
      "rating": "2561",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/26667312.39f2c001.160x160o.2801c31a86c5@2x.jpeg",
      "countryClass": "country-cn"
    },
    {
      "username": "HouYifan",
      "rating": "2658",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/33196819.8c1c6ef7.160x160o.1e476f3ed308@2x.jpeg",
      "countryClass": "country-cn"
    },
    {
      "username": "JuditPolgar",
      "rating": "2735",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/3889226.ca24d690.160x160o.d517847872e0@2x.jpeg",
      "countryClass": "country-hu"
    },
    {
      "username": "IMRosen",
      "rating": "2456",
      "title": "IM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/6555034.80dd75f0.160x160o.f44165f32aa9@2x.jpg",
      "countryClass": "country-us"
    },
    {
      "username": "GothamChess",
      "rating": "2322",
      "title": "IM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/33945736.eb0c3771.160x160o.5c10cab1b1bd@2x.png",
      "countryClass": "country-us"
    },
    {
      "username": "annacramling",
      "rating": "2132",
      "title": "WFM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/70349336.09d03b0c.160x160o.e5285fcbea8d@2x.jpg",
      "countryClass": "country-se"
    },
    {
      "username": "AlexandraBotez",
      "rating": "2082",
      "title": "WFM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/28583276.401697ff.160x160o.286b3b314897@2x.jpg",
      "countryClass": "country-ca"
    },
    {
      "username": "nihalsarin",
      "rating": "2700",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/7195919.159050ca.160x160o.4acc03905b52@2x.jpg",
      "countryClass": "country-in"
    },
    {
      "username": "GukeshDommaraju",
      "rating": "2743",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/40996222.a634fe54.160x160o.ba8e5576bbc5@2x.jpeg",
      "countryClass": "country-in"
    },
    {
      "username": "rpragchess",
      "rating": "2716",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/28692936.b7d437d6.160x160o.3cc8e1ddc6aa@2x.jpeg",
      "countryClass": "country-in"
    },
    {
      "username": "viditchess",
      "rating": "2731",
      "title": "GM",
      "profilePic": "https://images.chesscomfiles.com/uploads/v1/user/8274000.18a13248.160x160o.8c8172fb260e@2x.jpeg",
      "countryClass": "country-in"
    }
  ];

  function getRandomUser() {
    return { ...randomUser[Math.floor(Math.random() * randomUser.length)] };
  }

  function getDifferentRandomUser(previousUser = selectedUser) {
    if (randomUser.length < 2 || !previousUser?.username) return getRandomUser();

    const previousIndex = randomUser.findIndex((user) => user.username === previousUser.username);
    if (previousIndex === -1) return getRandomUser();

    const offset = 1 + Math.floor(Math.random() * (randomUser.length - 1));
    return { ...randomUser[(previousIndex + offset) % randomUser.length] };
  }

  let selectedUser = getRandomUser();
  let opponentRoot = null;
  let opponentIdentity = null;
  let selfIdentity = null;
  let pendingUpdates = false;
  let rafId = null;
  let gameIdPollId = null;
  let originalStates = new WeakMap();
  const modifiedElements = new Set();
  const insertedElements = new Set();

  const storageDefaults = {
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
    FROZEN_PLAYER: null,
    RECENT_GAME_PLAYERS: {},
    username: '',
    rating: '',
    profilePic: '',
    title: '',
    countryClass: ''
  };

  const selectors = {
    playerTop: [
      '#board-layout-player-top',
      '.board-layout-player-top',
      '.player-top'
    ],
    playerBottom: [
      '#board-layout-player-bottom',
      '.board-layout-player-bottom',
      '.player-bottom'
    ],
    tagline: [
      '.player-tagline .cc-user-block-component',
      '.player-tagline > div',
      '.player-tagline'
    ],
    username: [
      '[data-test-element="user-tagline-username"]',
      '.cc-user-username-component',
      '[class*="username"]'
    ],
    rating: [
      '[data-cy="user-tagline-rating"]',
      '.cc-user-rating-white',
      '[class*="rating"]'
    ],
    profilePic: [
      '.player-avatar [data-cy="avatar"]',
      '.player-avatar img',
      '[class*="avatar"] img'
    ],
    title: [
      '.cc-user-title-component',
      '[data-test-element*="title"]',
      '[class*="user-title"]',
      '[class*="title"]'
    ],
    flag: [
      '.cc-country-flag-component',
      '.country-flags-component',
      '[class^="country-"]',
      '[class*=" country-"]'
    ],
    connection: [
      '.connection-component',
      '[class*="connection-"]'
    ],
    badge: [
      '.mvp-badge-component',
      '.mvp-badge-icon'
    ]
  };

  const playerRootSelector = [...selectors.playerTop, ...selectors.playerBottom].join(',');

  function queryMatches(selectorList, root = document) {
    if (!root?.querySelectorAll) return [];

    for (const selector of selectorList) {
      const matches = [...root.querySelectorAll(selector)];
      if (matches.length > 0) return matches;
    }

    return [];
  }

  function queryFirst(selectorList, root = document) {
    return queryMatches(selectorList, root)[0] || null;
  }

  function saveSettings(values) {
    return chrome.storage?.local?.set(values)?.catch?.(console.error);
  }

  function isPlayer(value) {
    return Boolean(
      value &&
      value.username &&
      value.rating &&
      isValidProfilePic(value.profilePic) &&
      value.title
    );
  }

  function isValidProfilePic(value) {
    return typeof value === 'string' && /^https:\/\/\S+$/i.test(value);
  }

  function copyPlayer(value) {
    if (!value || typeof value !== 'object') return null;

    return {
      username: value.username || '',
      rating: value.rating || '',
      profilePic: value.profilePic || '',
      title: value.title || '',
      countryClass: value.countryClass || 'country-no'
    };
  }

  function getGameIdFromUrl(url = window.location.href) {
    const match = url.match(/\/game\/(?:live\/|daily\/)?(\d+)/);
    return match ? match[1] : null;
  }

  function getRecentGamePlayer(values, gameId) {
    if (!gameId) return null;
    const player = copyPlayer(values.RECENT_GAME_PLAYERS?.[gameId]?.player);
    return isPlayer(player) ? player : null;
  }

  async function saveRecentGamePlayer(gameId, player) {
    if (!gameId || !isPlayer(player)) return;

    const values = await chrome.storage.local.get({ RECENT_GAME_PLAYERS: {} });
    const entries = {
      ...values.RECENT_GAME_PLAYERS,
      [gameId]: {
        player: copyPlayer(player),
        updatedAt: Date.now()
      }
    };
    const recentEntries = Object.entries(entries)
      .sort(([, left], [, right]) => right.updatedAt - left.updatedAt)
      .slice(0, 20);

    await saveSettings({ RECENT_GAME_PLAYERS: Object.fromEntries(recentEntries) });
  }

  function buildStoredCustomPlayer(values) {
    const customPlayer = copyPlayer(values.CUSTOM_PLAYER) || {};
    const storedPlayer = { ...selectedUser };
    const flatValues = {
      username: values.username,
      rating: values.rating,
      profilePic: values.profilePic,
      title: values.title,
      countryClass: values.countryClass
    };

    for (const [key, value] of Object.entries(customPlayer)) {
      if (!value) continue;
      if (key === 'profilePic' && !isValidProfilePic(value)) continue;
      storedPlayer[key] = value;
    }

    for (const [key, value] of Object.entries(flatValues)) {
      if (!value) continue;
      if (key === 'profilePic' && !isValidProfilePic(value)) continue;
      storedPlayer[key] = value;
    }

    return storedPlayer;
  }

  function setDocumentMode() {
    const root = document.documentElement;
    if (!root) return;

    if (toggleStates.enabled) {
      root.removeAttribute('data-cloakchess-disabled');
    } else {
      root.setAttribute('data-cloakchess-disabled', 'true');
    }
  }

  function applyStoredSettings(values = {}) {
    const randomizeEnabled = values.RANDOMIZE_ENABLED !== false;

    toggleStates = {
      enabled: values.CLOAKCHESS_ENABLED !== false,
      hideRating: Boolean(values.HIDE_RATING),
      hideUsername: Boolean(values.HIDE_USERNAME),
      hideProfilePic: Boolean(values.HIDE_PROFILE_PIC),
      hideTitle: Boolean(values.HIDE_TITLE),
      hideCountry: Boolean(values.HIDE_COUNTRY),
      hideConnection: Boolean(values.HIDE_CONNECTION),
      strictMode: Boolean(values.STRICT_MODE),
      randomizeEnabled,
      customPlayerEnabled: randomizeEnabled ? false : Boolean(values.CUSTOM_PLAYER_ENABLED)
    };

    if (toggleStates.customPlayerEnabled) {
      selectedUser = buildStoredCustomPlayer(values);
    } else if (!toggleStates.randomizeEnabled && isPlayer(values.FROZEN_PLAYER)) {
      selectedUser = copyPlayer(values.FROZEN_PLAYER);
    } else if (toggleStates.randomizeEnabled) {
      const gamePlayer = getRecentGamePlayer(values, getGameIdFromUrl());
      if (gamePlayer) selectedUser = gamePlayer;
    }

    setDocumentMode();
  }

  async function loadSettings() {
    const values = await chrome.storage.local.get(storageDefaults);
    applyStoredSettings(values);

    if (toggleStates.customPlayerEnabled) {
      if (!isPlayer(values.CUSTOM_PLAYER)) {
        await saveSettings({ CUSTOM_PLAYER: copyPlayer(selectedUser) });
      }
    } else if (!toggleStates.randomizeEnabled) {
      if (!isPlayer(values.FROZEN_PLAYER)) {
        await saveSettings({ FROZEN_PLAYER: copyPlayer(selectedUser) });
      }
    } else if (currentGameId && !getRecentGamePlayer(values, currentGameId)) {
      await saveRecentGamePlayer(currentGameId, selectedUser);
    }

    return values;
  }

  function getElementState(element) {
    let state = originalStates.get(element);
    if (!state) {
      state = { attributes: new Map() };
      originalStates.set(element, state);
      modifiedElements.add(element);
    }
    return state;
  }

  function getSourceText(element) {
    const state = originalStates.get(element);
    if (!state?.text) return element.textContent || '';
    if (element.textContent !== state.text.applied) return element.textContent || '';
    return state.text.value;
  }

  function setTrackedText(element, value) {
    const state = getElementState(element);
    if (!state.text) {
      state.text = { value: element.textContent || '', applied: null };
    } else if (element.textContent !== state.text.applied) {
      state.text.value = element.textContent || '';
    }

    state.text.applied = value;
    if (element.textContent !== value) element.textContent = value;
  }

  function getSourceAttribute(element, name) {
    const state = originalStates.get(element);
    const attribute = state?.attributes.get(name);
    const currentValue = element.getAttribute(name);
    if (!attribute || currentValue !== attribute.applied) return currentValue;
    return attribute.had ? attribute.value : null;
  }

  function setTrackedAttribute(element, name, value) {
    const state = getElementState(element);
    let attribute = state.attributes.get(name);
    const currentValue = element.getAttribute(name);

    if (!attribute) {
      attribute = {
        had: element.hasAttribute(name),
        value: currentValue,
        applied: null
      };
      state.attributes.set(name, attribute);
    } else if (currentValue !== attribute.applied) {
      attribute.had = element.hasAttribute(name);
      attribute.value = currentValue;
    }

    attribute.applied = value;
    if (value === null) {
      if (element.hasAttribute(name)) element.removeAttribute(name);
    } else if (currentValue !== value) {
      element.setAttribute(name, value);
    }
  }

  function setTrackedDisplay(element, value, priority = '') {
    const state = getElementState(element);
    const currentValue = element.style.getPropertyValue('display');
    const currentPriority = element.style.getPropertyPriority('display');

    if (!state.display) {
      state.display = {
        value: currentValue,
        priority: currentPriority,
        appliedValue: null,
        appliedPriority: null
      };
    } else if (currentValue !== state.display.appliedValue || currentPriority !== state.display.appliedPriority) {
      state.display.value = currentValue;
      state.display.priority = currentPriority;
    }

    state.display.appliedValue = value;
    state.display.appliedPriority = priority;
    if (value) {
      element.style.setProperty('display', value, priority);
    } else {
      element.style.removeProperty('display');
    }
  }

  function showTrackedElement(element) {
    const state = originalStates.get(element);
    if (!state?.display) return;
    setTrackedDisplay(element, state.display.value, state.display.priority);
  }

  function setTrackedClassName(element, value) {
    const state = getElementState(element);
    if (!state.className) {
      state.className = { value: element.className, applied: null };
    } else if (element.className !== state.className.applied) {
      state.className.value = element.className;
    }

    state.className.applied = value;
    if (element.className !== value) element.className = value;
  }

  function markElementReady(element) {
    if (element) setTrackedAttribute(element, 'data-cloakchess-ready', 'true');
  }

  function restoreAllElements() {
    isExtensionUpdate = true;

    for (const element of insertedElements) {
      element.remove?.();
    }

    for (const element of modifiedElements) {
      const state = originalStates.get(element);
      if (!state || !element.isConnected) continue;

      if (state.text) element.textContent = state.text.value;
      if (state.className) element.className = state.className.value;
      if (state.display) {
        if (state.display.value) {
          element.style.setProperty('display', state.display.value, state.display.priority);
        } else {
          element.style.removeProperty('display');
        }
      }
      for (const [name, attribute] of state.attributes) {
        if (attribute.had) {
          element.setAttribute(name, attribute.value);
        } else {
          element.removeAttribute(name);
        }
      }
    }

    modifiedElements.clear();
    insertedElements.clear();
    originalStates = new WeakMap();
    window.setTimeout(() => {
      isExtensionUpdate = false;
    }, 0);
  }

  function pruneDetachedElements() {
    for (const element of modifiedElements) {
      if (!element.isConnected) {
        modifiedElements.delete(element);
        originalStates.delete(element);
      }
    }
    for (const element of insertedElements) {
      if (!element.isConnected) insertedElements.delete(element);
    }
  }

  function normalizeIdentity(value) {
    return value?.trim().toLowerCase().replace(/^@/, '') || null;
  }

  function getPlayerIdentity(root) {
    if (!root) return null;
    const usernameElement = queryFirst(selectors.username, root);
    const memberLink = usernameElement?.closest?.('a[href*="/member/"]') || root.querySelector('a[href*="/member/"]');
    const href = memberLink ? getSourceAttribute(memberLink, 'href') : null;
    const memberMatch = href?.match(/\/member\/([^/?#]+)/i);

    if (memberMatch) {
      try {
        return normalizeIdentity(decodeURIComponent(memberMatch[1]));
      } catch {
        return normalizeIdentity(memberMatch[1]);
      }
    }

    return usernameElement ? normalizeIdentity(getSourceText(usernameElement)) : null;
  }

  function getPlayerRoots() {
    return {
      top: queryFirst(selectors.playerTop),
      bottom: queryFirst(selectors.playerBottom)
    };
  }

  function refreshOpponentRoot() {
    const roots = getPlayerRoots();
    const candidates = [roots.top, roots.bottom].filter(Boolean);

    if (!opponentIdentity && roots.top) {
      opponentIdentity = getPlayerIdentity(roots.top);
    }
    if (!selfIdentity && roots.bottom) {
      selfIdentity = getPlayerIdentity(roots.bottom);
    }

    let nextRoot = null;
    if (opponentIdentity) {
      nextRoot = candidates.find((root) => getPlayerIdentity(root) === opponentIdentity) || null;
    }
    if (!nextRoot && selfIdentity) {
      nextRoot = candidates.find((root) => {
        const identity = getPlayerIdentity(root);
        return identity && identity !== selfIdentity;
      }) || null;
    }
    if (!nextRoot && candidates.includes(opponentRoot)) nextRoot = opponentRoot;
    if (!nextRoot) nextRoot = roots.top || roots.bottom || null;

    const nextIdentity = getPlayerIdentity(nextRoot);
    if (nextIdentity && nextIdentity !== selfIdentity) {
      opponentIdentity = nextIdentity;
    }

    const rootChanged = nextRoot !== opponentRoot;
    if (rootChanged) {
      restoreAllElements();
      opponentRoot?.removeAttribute?.('data-cloakchess-opponent');
      opponentRoot = nextRoot;
    }

    for (const root of candidates) {
      if (root === opponentRoot && toggleStates.enabled) {
        if (root.getAttribute('data-cloakchess-opponent') !== 'true') {
          root.setAttribute('data-cloakchess-opponent', 'true');
        }
      } else if (root.hasAttribute('data-cloakchess-opponent')) {
        root.removeAttribute('data-cloakchess-opponent');
      }
    }

    return rootChanged;
  }

  function getOpponentElements(selectorList) {
    return opponentRoot ? queryMatches(selectorList, opponentRoot) : [];
  }

  function hideElement(selectorList) {
    for (const element of getOpponentElements(selectorList)) {
      setTrackedDisplay(element, 'none', 'important');
    }
  }

  function showElement(selectorList) {
    for (const element of getOpponentElements(selectorList)) {
      showTrackedElement(element);
      markElementReady(element);
    }
  }

  function updateUsername(newUsername) {
    if (!newUsername) return;

    for (const element of getOpponentElements(selectors.username)) {
      setTrackedText(element, newUsername);
      markElementReady(element);

      const memberLink = element.matches?.('a') ? element : element.closest?.('a[href]');
      if (memberLink) {
        setTrackedAttribute(memberLink, 'href', `/member/${encodeURIComponent(newUsername)}`);
        if (memberLink.hasAttribute('title')) setTrackedAttribute(memberLink, 'title', newUsername);
        if (memberLink.hasAttribute('aria-label')) setTrackedAttribute(memberLink, 'aria-label', newUsername);
      }
    }
  }

  function updateRating(newRating) {
    if (!newRating) return;

    for (const element of getOpponentElements(selectors.rating)) {
      setTrackedText(element, `(${newRating})`);
      markElementReady(element);
    }
  }

  function updateProfilePic(imageUrl) {
    if (!imageUrl) return;

    for (const element of getOpponentElements(selectors.profilePic)) {
      setTrackedAttribute(element, 'src', imageUrl);
      setTrackedAttribute(element, 'srcset', `${imageUrl} 1x, ${imageUrl} 2x`);
      setTrackedAttribute(element, 'data-src', null);
      setTrackedAttribute(element, 'data-srcset', null);
      setTrackedAttribute(element, 'alt', 'Anonymous opponent');
      markElementReady(element);
    }
  }

  function updateTitle(newTitle) {
    if (!newTitle || !opponentRoot) return;
    const existing = queryFirst(selectors.title, opponentRoot);

    if (existing) {
      setTrackedText(existing, newTitle);
      markElementReady(existing);
      return;
    }

    const container = queryFirst(selectors.tagline, opponentRoot);
    if (!container) return;
    const titleElement = document.createElement('a');
    titleElement.className = 'cc-text-x-small-bold cc-user-title-component';
    titleElement.href = '/members/titled-players';
    titleElement.target = '_blank';
    titleElement.rel = 'noopener noreferrer';
    titleElement.textContent = newTitle;
    titleElement.setAttribute('data-cloakchess-ready', 'true');
    titleElement.setAttribute('data-cloakchess-inserted', 'true');
    insertedElements.add(titleElement);
    container.insertBefore(titleElement, container.firstChild);
  }

  function hideBadge() {
    for (const badge of getOpponentElements(selectors.badge)) {
      setTrackedDisplay(badge, 'none', 'important');
    }
  }

  function updateCountryFlag(newCountryClass = 'country-no') {
    if (!newCountryClass) return;
    const countryBaseClasses = new Set([
      'country-flags-component',
      'cc-country-flag-component',
      'cc-country-flag-small'
    ]);

    for (const container of getOpponentElements(selectors.flag)) {
      const nextClasses = [...container.classList].filter((className) => {
        return !className.startsWith('country-') || countryBaseClasses.has(className);
      });
      nextClasses.push(newCountryClass);
      setTrackedClassName(container, [...new Set(nextClasses)].join(' '));
      if (container.hasAttribute('title')) setTrackedAttribute(container, 'title', 'Anonymous country');
      if (container.hasAttribute('aria-label')) setTrackedAttribute(container, 'aria-label', 'Anonymous country');
      markElementReady(container);
    }
  }

  function disableCloakChess() {
    setDocumentMode();
    restoreAllElements();
    for (const root of Object.values(getPlayerRoots())) {
      root?.removeAttribute?.('data-cloakchess-opponent');
    }
  }

  function applyToggleStates() {
    setDocumentMode();
    if (!toggleStates.enabled) {
      disableCloakChess();
      return;
    }

    refreshOpponentRoot();
    if (!opponentRoot) return;

    const shouldHideUsername = toggleStates.hideUsername || toggleStates.strictMode;
    const shouldHideRating = toggleStates.hideRating || toggleStates.strictMode;
    const shouldHideProfilePic = toggleStates.hideProfilePic || toggleStates.strictMode;
    const shouldHideTitle = toggleStates.hideTitle || toggleStates.strictMode;
    const shouldHideCountry = toggleStates.hideCountry || toggleStates.strictMode;
    const shouldHideConnection = toggleStates.hideConnection || toggleStates.strictMode;

    if (shouldHideUsername) {
      hideElement(selectors.username);
    } else {
      showElement(selectors.username);
      updateUsername(lastExtensionValues.username);
    }

    if (shouldHideRating) {
      hideElement(selectors.rating);
    } else {
      showElement(selectors.rating);
      updateRating(lastExtensionValues.rating);
    }

    if (shouldHideProfilePic) {
      hideElement(selectors.profilePic);
    } else {
      showElement(selectors.profilePic);
      updateProfilePic(lastExtensionValues.profilePic);
    }

    if (shouldHideTitle) {
      hideElement(selectors.title);
    } else {
      showElement(selectors.title);
      updateTitle(lastExtensionValues.title);
    }

    if (shouldHideCountry) {
      hideElement(selectors.flag);
    } else {
      showElement(selectors.flag);
      updateCountryFlag(lastExtensionValues.countryClass);
    }

    if (shouldHideConnection) {
      hideElement(selectors.connection);
    } else {
      showElement(selectors.connection);
    }

    hideBadge();
  }

  async function choosePlayerForGame(gameId) {
    const values = await chrome.storage.local.get({ RECENT_GAME_PLAYERS: {} });
    const storedPlayer = getRecentGamePlayer(values, gameId);
    selectedUser = storedPlayer || getDifferentRandomUser();
    if (!storedPlayer) await saveRecentGamePlayer(gameId, selectedUser);
  }

  async function persistSelectedUser() {
    if (toggleStates.customPlayerEnabled) {
      await saveSettings({ CUSTOM_PLAYER: copyPlayer(selectedUser) });
    } else if (toggleStates.randomizeEnabled) {
      await saveRecentGamePlayer(currentGameId, selectedUser);
    } else {
      await saveSettings({ FROZEN_PLAYER: copyPlayer(selectedUser) });
    }
  }

  function scheduleUpdate() {
    if (pendingUpdates) return;
    pendingUpdates = true;
    requestAnimationFrame(() => {
      updateAllElements();
      pendingUpdates = false;
    });
  }

  function handleGameChange() {
    if (document.hidden || rafId) return;

    rafId = requestAnimationFrame(async () => {
      try {
        const newGameId = getGameIdFromUrl();
        const gameChanged = newGameId !== currentGameId;

        if (gameChanged) {
          currentGameId = newGameId;
          opponentIdentity = null;
        }

        const rootChanged = refreshOpponentRoot();

        if (gameChanged && newGameId && toggleStates.randomizeEnabled && !toggleStates.customPlayerEnabled) {
          await choosePlayerForGame(newGameId);
        }

        if (gameChanged || rootChanged) scheduleUpdate();
      } catch (error) {
        console.warn('CloakChess failed to handle a game change:', error);
      } finally {
        rafId = null;
      }
    });
  }

  function startGameIdPolling() {
    if (gameIdPollId) return;
    gameIdPollId = window.setInterval(handleGameChange, 1000);
    window.addEventListener('popstate', handleGameChange, { passive: true });
    document.addEventListener('visibilitychange', handleGameChange, { passive: true });
  }

  function nodeTouchesPlayerRoot(node) {
    if (!node || node.nodeType !== 1) return false;
    return Boolean(
      node.matches?.(playerRootSelector) ||
      node.closest?.(playerRootSelector) ||
      node.querySelector?.(playerRootSelector)
    );
  }

  function isRelevantMutation(mutation) {
    const target = mutation.target?.nodeType === 3 ? mutation.target.parentElement : mutation.target;
    if (nodeTouchesPlayerRoot(target)) return true;

    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
      return Boolean(target?.matches?.('chess-board, wc-chess-board, [id*="board"]'));
    }

    return [...mutation.addedNodes, ...mutation.removedNodes].some(nodeTouchesPlayerRoot);
  }

  function monitorDomChanges() {
    if (observer || !document.body) return;

    observer = new MutationObserver((mutations) => {
      if (isExtensionUpdate || !mutations.some(isRelevantMutation)) return;
      scheduleUpdate();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['src', 'srcset', 'data-src', 'data-srcset', 'class', 'style', 'alt', 'href', 'aria-label', 'title']
    });
  }

  function updateAllElements() {
    if (!selectedUser) selectedUser = getRandomUser();

    pruneDetachedElements();
    lastExtensionValues = copyPlayer(selectedUser);
    document.documentElement?.setAttribute('data-cloakchess-initialized', 'true');
    isExtensionUpdate = true;
    applyToggleStates();
    monitorDomChanges();
    window.setTimeout(() => {
      isExtensionUpdate = false;
    }, 0);
  }

  function retryUpdate(attempt = 0) {
    if (attempt >= 8) return;
    window.setTimeout(() => {
      updateAllElements();
      retryUpdate(attempt + 1);
    }, 250);
  }

  function updateCustomPlayer(patch) {
    const validPatch = Object.fromEntries(
      Object.entries(patch).filter(([key, value]) => {
        if (!value) return false;
        return key !== 'profilePic' || isValidProfilePic(value);
      })
    );
    selectedUser = { ...selectedUser, ...validPatch };
    toggleStates.customPlayerEnabled = true;
    toggleStates.randomizeEnabled = false;
    saveSettings({
      ...validPatch,
      CUSTOM_PLAYER: copyPlayer(selectedUser),
      CUSTOM_PLAYER_ENABLED: true,
      RANDOMIZE_ENABLED: false
    });
    updateAllElements();
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    isExtensionUpdate = true;

    const toggleActions = {
      HIDE_RATING: 'hideRating',
      HIDE_USERNAME: 'hideUsername',
      HIDE_PROFILE_PIC: 'hideProfilePic',
      HIDE_TITLE: 'hideTitle',
      HIDE_COUNTRY: 'hideCountry',
      HIDE_CONNECTION: 'hideConnection',
      STRICT_MODE: 'strictMode',
      CLOAKCHESS_ENABLED: 'enabled'
    };

    if (toggleActions[message.action]) {
      toggleStates[toggleActions[message.action]] = Boolean(message.value);
      saveSettings({ [message.action]: Boolean(message.value) });
      updateAllElements();
    } else {
      switch (message.action) {
        case 'RANDOMIZE_ENABLED':
          toggleStates.randomizeEnabled = Boolean(message.value);
          if (message.value) {
            toggleStates.customPlayerEnabled = false;
            saveSettings({ RANDOMIZE_ENABLED: true, CUSTOM_PLAYER_ENABLED: false });
            persistSelectedUser();
          } else {
            saveSettings({
              RANDOMIZE_ENABLED: false,
              FROZEN_PLAYER: copyPlayer(selectedUser)
            });
          }
          break;
        case 'UPDATE_USERNAME':
          updateCustomPlayer({ username: message.value });
          break;
        case 'UPDATE_RATING':
          updateCustomPlayer({ rating: message.value });
          break;
        case 'UPDATE_PROFILE_PIC':
        case 'UPDATE_PROFILEPIC':
          updateCustomPlayer({ profilePic: message.value });
          break;
        case 'UPDATE_TITLE':
          updateCustomPlayer({ title: message.value });
          break;
        case 'UPDATE_USER_DATA':
          updateCustomPlayer(message.value);
          break;
        case 'ASSIGN_RANDOM_PLAYER':
          selectedUser = getDifferentRandomUser();
          toggleStates.customPlayerEnabled = false;
          saveSettings({ CUSTOM_PLAYER_ENABLED: false });
          persistSelectedUser();
          updateAllElements();
          break;
        default:
          console.warn('CloakChess received an unknown action:', message.action);
      }
    }

    window.setTimeout(() => {
      isExtensionUpdate = false;
    }, 0);
    sendResponse({ status: 'success' });
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;
    const relevantKeys = new Set(Object.keys(storageDefaults));
    if (!Object.keys(changes).some((key) => relevantKeys.has(key))) return;

    loadSettings()
      .then(scheduleUpdate)
      .catch((error) => console.warn('CloakChess failed to refresh settings:', error));
  });

  function initializeExtension() {
    currentGameId = getGameIdFromUrl();
    const settingsPromise = loadSettings().catch((error) => {
      console.warn('CloakChess failed to load settings:', error);
    });

    const start = () => {
      settingsPromise.finally(() => {
        updateAllElements();
        retryUpdate();
      });
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      requestAnimationFrame(start);
    } else {
      window.addEventListener('DOMContentLoaded', () => requestAnimationFrame(start), { once: true });
    }
  }

  initializeExtension();
  startGameIdPolling();

  window.__cloakChessRefresh = () => {
    loadSettings()
      .then(scheduleUpdate)
      .catch((error) => console.warn('CloakChess failed to refresh:', error));
  };
})();
