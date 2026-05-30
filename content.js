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
  ]

  function getRandomUser() {
    return randomUser[Math.floor(Math.random() * randomUser.length)];
  }

  let selectedUser = getRandomUser();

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
    tagline: [
      '#board-layout-player-top .player-tagline .cc-user-block-component',
      '#board-layout-player-top .player-tagline > div',
      '#board-layout-player-top .player-tagline',
      '.board-layout-player-top .player-tagline .cc-user-block-component',
      '.board-layout-player-top .player-tagline > div',
      '.board-layout-player-top .player-tagline',
      '.player-top .player-tagline > div',
      '.player-top .player-tagline'
    ],
    username: [
      '#board-layout-player-top [data-test-element="user-tagline-username"]',
      '#board-layout-player-top .cc-user-username-component',
      '.board-layout-player-top [data-test-element="user-tagline-username"]',
      '.board-layout-player-top .cc-user-username-component',
      '.player-top [data-test-element="user-tagline-username"]',
      '.player-top .cc-user-username-component',
      '#board-layout-player-top [class*="username"]',
      '.player-top [class*="username"]'
    ],
    rating: [
      '#board-layout-player-top [data-cy="user-tagline-rating"]',
      '#board-layout-player-top .cc-user-rating-white',
      '.board-layout-player-top [data-cy="user-tagline-rating"]',
      '.board-layout-player-top .cc-user-rating-white',
      '.player-top [data-cy="user-tagline-rating"]',
      '.player-top .cc-user-rating-white',
      '#board-layout-player-top [class*="rating"]',
      '.player-top [class*="rating"]'
    ],
    profilePic: [
      '#board-layout-player-top .player-avatar [data-cy="avatar"]',
      '#board-layout-player-top .player-avatar img',
      '.board-layout-player-top .player-avatar [data-cy="avatar"]',
      '.board-layout-player-top .player-avatar img',
      '.player-top .player-avatar [data-cy="avatar"]',
      '#board-layout-player-top [class*="avatar"] img',
      '.player-top .player-avatar img',
      '.player-top [class*="avatar"] img'
    ],
    title: [
      '#board-layout-player-top .cc-user-title-component',
      '.board-layout-player-top .cc-user-title-component',
      '.player-top .cc-user-title-component',
      '#board-layout-player-top [data-test-element*="title"]',
      '.player-top [data-test-element*="title"]',
      '#board-layout-player-top [class*="user-title"]',
      '.player-top [class*="title"]'
    ],
    flag: [
      '#board-layout-player-top .cc-country-flag-component',
      '#board-layout-player-top .country-flags-component',
      '.board-layout-player-top .cc-country-flag-component',
      '.board-layout-player-top .country-flags-component',
      '.player-top .cc-country-flag-component',
      '.player-top .country-flags-component',
      '#board-layout-player-top [class^="country-"]',
      '#board-layout-player-top [class*=" country-"]',
      '.player-top [class^="country-"]',
      '.player-top [class*=" country-"]'
    ],
    connection: [
      '#board-layout-player-top .connection-component',
      '.board-layout-player-top .connection-component',
      '.player-top .connection-component',
      '#board-layout-player-top [class*="connection-"]',
      '.player-top [class*="connection-"]'
    ],
    badge: [
      '#board-layout-player-top .mvp-badge-component',
      '#board-layout-player-top .mvp-badge-icon',
      '.player-top .mvp-badge-component',
      '.player-top .mvp-badge-icon'
    ]
  };

  function queryFirst(selectorList, root = document) {
    for (const selector of selectorList) {
      const el = root.querySelector(selector);
      if (el) return el;
    }
    return null;
  }

  function saveSettings(values) {
    chrome.storage?.local?.set(values)?.catch?.(console.error);
  }

  function markElementReady(el) {
    el?.setAttribute('data-cloakchess-ready', 'true');
  }

  function applyStoredSettings(values = {}) {
    const randomizeEnabled = values.RANDOMIZE_ENABLED !== false;

    toggleStates = {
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

    const storedUser = {
      username: values.username,
      rating: values.rating,
      profilePic: values.profilePic,
      title: values.title,
      countryClass: values.countryClass
    };

    const hasStoredUser = Object.values(storedUser).some(Boolean);
    if (hasStoredUser && toggleStates.customPlayerEnabled) {
      selectedUser = {
        ...selectedUser,
        ...Object.fromEntries(Object.entries(storedUser).filter(([, value]) => Boolean(value)))
      };
    }
  }

  function loadSettings() {
    return chrome.storage.local.get(storageDefaults).then((values) => {
      applyStoredSettings(values);
      return values;
    });
  }

  function getGameIdFromUrl(url = window.location.href) {
    const match = url.match(/\/game\/(?:live\/|daily\/)?(\d+)/);
    return match ? match[1] : null;
  }

  let pendingUpdates = false;
  let rafId = null;
  let gameIdPollId = null;

  function shouldRandomizeOnNewGame() {
    return toggleStates.randomizeEnabled && !toggleStates.customPlayerEnabled;
  }

  function chooseRandomUserForNewGame() {
    const previousUsername = selectedUser?.username;
    let nextUser = getRandomUser();

    if (randomUser.length > 1) {
      while (nextUser.username === previousUsername) {
        nextUser = getRandomUser();
      }
    }

    selectedUser = nextUser;
  }

  function handleGameChange() {
    if (rafId) {
      cancelAnimationFrame(rafId);
    }

    rafId = requestAnimationFrame(() => {
      const newGameId = getGameIdFromUrl();
      if (newGameId && newGameId !== currentGameId) {
        console.log("♟️ Game changed to:", newGameId);
        currentGameId = newGameId;
        if (shouldRandomizeOnNewGame()) {
          chooseRandomUserForNewGame();
        }
        scheduleUpdate();
      } else if (!newGameId && currentGameId) {
        currentGameId = null;
      }
      rafId = null;
    });
  }

  function startGameIdPolling() {
    if (gameIdPollId) return;

    gameIdPollId = window.setInterval(handleGameChange, 500);
  }

  function scheduleUpdate() {
    if (!pendingUpdates) {
      pendingUpdates = true;
      requestAnimationFrame(() => {
        updateAllElements();
        pendingUpdates = false;
      });
    }
  }

  function overrideHistoryMethods() {
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function(...args) {
      originalPushState.apply(this, args);
      handleGameChange();
    };

    history.replaceState = function(...args) {
      originalReplaceState.apply(this, args);
      handleGameChange();
    };

    window.addEventListener('popstate', handleGameChange, { passive: true });
    window.addEventListener('scroll', () => { }, { passive: true });
    window.addEventListener('touchstart', () => { }, { passive: true });
    window.addEventListener('touchmove', () => { }, { passive: true });
    window.addEventListener('wheel', () => { }, { passive: true });
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log(' Received message:', message);
    isExtensionUpdate = true;

    switch (message.action) {
      case 'HIDE_RATING':
        toggleStates.hideRating = message.value;
        saveSettings({ HIDE_RATING: message.value });
        applyToggleStates();
        break;
      case 'HIDE_USERNAME':
        toggleStates.hideUsername = message.value;
        saveSettings({ HIDE_USERNAME: message.value });
        applyToggleStates();
        break;
      case 'HIDE_PROFILE_PIC':
        toggleStates.hideProfilePic = message.value;
        saveSettings({ HIDE_PROFILE_PIC: message.value });
        applyToggleStates();
        break;
      case 'HIDE_TITLE':
        toggleStates.hideTitle = message.value;
        saveSettings({ HIDE_TITLE: message.value });
        applyToggleStates();
        break;
      case 'HIDE_COUNTRY':
        toggleStates.hideCountry = message.value;
        saveSettings({ HIDE_COUNTRY: message.value });
        applyToggleStates();
        break;
      case 'HIDE_CONNECTION':
        toggleStates.hideConnection = message.value;
        saveSettings({ HIDE_CONNECTION: message.value });
        applyToggleStates();
        break;
      case 'STRICT_MODE':
        toggleStates.strictMode = message.value;
        saveSettings({ STRICT_MODE: message.value });
        applyToggleStates();
        break;
      case 'RANDOMIZE_ENABLED':
        toggleStates.randomizeEnabled = message.value;
        if (message.value) {
          toggleStates.customPlayerEnabled = false;
        }
        saveSettings({
          RANDOMIZE_ENABLED: message.value,
          ...(message.value ? { CUSTOM_PLAYER_ENABLED: false } : {})
        });
        break;
      case 'UPDATE_USERNAME':
        lastExtensionValues.username = message.value;
        selectedUser = { ...selectedUser, username: message.value };
        toggleStates.customPlayerEnabled = true;
        toggleStates.randomizeEnabled = false;
        saveSettings({ username: message.value, CUSTOM_PLAYER_ENABLED: true, RANDOMIZE_ENABLED: false });
        if (!toggleStates.hideUsername) {
          updateUsername(message.value);
        }
        break;
      case 'UPDATE_RATING':
        lastExtensionValues.rating = message.value;
        selectedUser = { ...selectedUser, rating: message.value };
        toggleStates.customPlayerEnabled = true;
        toggleStates.randomizeEnabled = false;
        saveSettings({ rating: message.value, CUSTOM_PLAYER_ENABLED: true, RANDOMIZE_ENABLED: false });
        if (!toggleStates.hideRating) {
          updateRating(message.value);
        }
        break;
      case 'UPDATE_PROFILE_PIC':
      case 'UPDATE_PROFILEPIC':
        lastExtensionValues.profilePic = message.value;
        selectedUser = { ...selectedUser, profilePic: message.value };
        toggleStates.customPlayerEnabled = true;
        toggleStates.randomizeEnabled = false;
        saveSettings({ profilePic: message.value, CUSTOM_PLAYER_ENABLED: true, RANDOMIZE_ENABLED: false });
        if (!toggleStates.hideProfilePic) {
          updateProfilePic(message.value);
        }
        break;
      case 'UPDATE_TITLE':
        lastExtensionValues.title = message.value;
        selectedUser = { ...selectedUser, title: message.value };
        toggleStates.customPlayerEnabled = true;
        toggleStates.randomizeEnabled = false;
        saveSettings({ title: message.value, CUSTOM_PLAYER_ENABLED: true, RANDOMIZE_ENABLED: false });
        applyToggleStates();
        break;
      case 'UPDATE_USER_DATA':
        selectedUser = {
          ...selectedUser,
          ...message.value
        };
        lastExtensionValues = {
          ...lastExtensionValues,
          ...message.value
        };
        toggleStates.customPlayerEnabled = true;
        toggleStates.randomizeEnabled = false;
        saveSettings({ ...message.value, CUSTOM_PLAYER_ENABLED: true, RANDOMIZE_ENABLED: false });
        applyToggleStates();
        break;
      case 'ASSIGN_RANDOM_PLAYER':
        selectedUser = getRandomUser();
        lastExtensionValues = {
          username: selectedUser.username,
          rating: selectedUser.rating,
          profilePic: selectedUser.profilePic,
          title: selectedUser.title,
          countryClass: selectedUser.countryClass
        };
        toggleStates.customPlayerEnabled = false;
        saveSettings({ ...lastExtensionValues, CUSTOM_PLAYER_ENABLED: false });
        applyToggleStates();
        break;
      default:
        console.warn(' Unknown action:', message.action);
    }

    setTimeout(() => {
      isExtensionUpdate = false;
    }, 100);
    sendResponse({ status: 'success' });
  });

  function applyToggleStates() {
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
      if (lastExtensionValues.username) {
        updateUsername(lastExtensionValues.username);
      }
    }

    if (shouldHideRating) {
      hideElement(selectors.rating);
    } else {
      showElement(selectors.rating);
      if (lastExtensionValues.rating) {
        updateRating(lastExtensionValues.rating);
      }
    }

    if (shouldHideProfilePic) {
      hideElement(selectors.profilePic);
    } else {
      showElement(selectors.profilePic);
      if (lastExtensionValues.profilePic) {
        updateProfilePic(lastExtensionValues.profilePic);
      }
    }

    if (shouldHideTitle) {
      hideElement(selectors.title);
    } else {
      showElement(selectors.title);
      if (lastExtensionValues.title) {
        updateTitle(lastExtensionValues.title);
      }
    }

    if (shouldHideCountry) {
      hideElement(selectors.flag);
    } else {
      showElement(selectors.flag);
      if (lastExtensionValues.countryClass) {
        updateCountryFlag(lastExtensionValues.countryClass);
      }
    }

    if (shouldHideConnection) {
      hideElement(selectors.connection);
    } else {
      showElement(selectors.connection);
    }

    hideBadge();
  }

  function hideElement(selectorList) {
    const selectorsToUse = Array.isArray(selectorList) ? selectorList : [selectorList];
    selectorsToUse.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.style.getPropertyValue('display') !== 'none') {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    });
  }

  function showElement(selectorList) {
    const selectorsToUse = Array.isArray(selectorList) ? selectorList : [selectorList];
    selectorsToUse.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        markElementReady(el);
        if (el.style.getPropertyValue('display') === 'none') {
          el.style.removeProperty('display');
        }
      });
    });
  }

  function updateUsername(newUsername) {
    if (!newUsername) return;
    const el = queryFirst(selectors.username);
    if (el) {
      el.textContent = newUsername;
      markElementReady(el);
    }
  }

  function updateRating(newRating) {
    if (!newRating) return;
    const el = queryFirst(selectors.rating);
    if (el) {
      el.textContent = `(${newRating})`;
      markElementReady(el);
    }
  }

  function updateProfilePic(imageUrl) {
    if (!imageUrl) return;
    const el = queryFirst(selectors.profilePic);
    if (el) {
      el.setAttribute('src', imageUrl);
      el.setAttribute('srcset', `${imageUrl} 1x, ${imageUrl} 2x`);
      el.removeAttribute('data-src');
      el.removeAttribute('data-srcset');
      el.src = imageUrl;
      el.srcset = `${imageUrl} 1x, ${imageUrl} 2x`;
      el.alt = 'Profile Pic';
      markElementReady(el);
    }
  }

  function updateTitle(newTitle) {
    if (!newTitle) return;
    const container = queryFirst(selectors.tagline);
    if (!container) return;

    const existing = queryFirst(selectors.title, container);
    if (existing) {
      existing.textContent = newTitle;
      markElementReady(existing);
    } else {
      const titleEl = document.createElement('a');
      titleEl.className = 'cc-text-x-small-bold cc-user-title-component';
      titleEl.href = '/members/titled-players';
      titleEl.target = '_blank';
      titleEl.textContent = newTitle;
      markElementReady(titleEl);
      container.insertBefore(titleEl, container.firstChild);
    }
  }

  function hideBadge() {
    selectors.badge.forEach((selector) => {
      document.querySelectorAll(selector).forEach((badge) => {
        badge.style.display = 'none';
      });
    });
  }

  function updateCountryFlag(newCountryClass = 'country-no') {
    if (!newCountryClass) return;
    const container = queryFirst(selectors.flag);
    if (!container) return;

    const countryBaseClasses = new Set([
      'country-flags-component',
      'cc-country-flag-component',
      'cc-country-flag-small'
    ]);
    const existingCountryClass = [...container.classList].find((cls) => {
      return cls.startsWith('country-') && !countryBaseClasses.has(cls);
    });
    if (existingCountryClass) {
      container.classList.replace(existingCountryClass, newCountryClass);
    } else {
      container.classList.add(newCountryClass);
    }
    markElementReady(container);
  }

  function monitorDomChanges() {
    const targetNode = queryFirst(selectors.playerTop) || document.body;
    if (!targetNode) return;

    if (observer) observer.disconnect();

    let updateTimeout = null;
    const debouncedUpdate = () => {
      if (updateTimeout) {
        clearTimeout(updateTimeout);
      }

      updateTimeout = setTimeout(() => {
        if (isExtensionUpdate) return;

        requestAnimationFrame(() => {
          const elements = {
            username: queryFirst(selectors.username),
            rating: queryFirst(selectors.rating),
            profilePic: queryFirst(selectors.profilePic),
            title: queryFirst(selectors.title),
            country: queryFirst(selectors.flag)
          };

          const updates = [];

          if (elements.username && lastExtensionValues.username &&
            elements.username.textContent.trim().toLowerCase() !== lastExtensionValues.username.toLowerCase()) {
            updates.push(() => updateUsername(lastExtensionValues.username));
          }
          if (elements.rating && lastExtensionValues.rating &&
            elements.rating.textContent !== `(${lastExtensionValues.rating})`) {
            updates.push(() => updateRating(lastExtensionValues.rating));
          }
          if (elements.profilePic && lastExtensionValues.profilePic &&
            (elements.profilePic.currentSrc !== lastExtensionValues.profilePic ||
              elements.profilePic.src !== lastExtensionValues.profilePic ||
              !elements.profilePic.srcset.includes(lastExtensionValues.profilePic))) {
            updates.push(() => updateProfilePic(lastExtensionValues.profilePic));
          }
          if (elements.title && lastExtensionValues.title &&
            elements.title.textContent !== lastExtensionValues.title) {
            updates.push(() => updateTitle(lastExtensionValues.title));
          }
          if (elements.country && lastExtensionValues.countryClass &&
            !elements.country.classList.contains(lastExtensionValues.countryClass)) {
            updates.push(() => updateCountryFlag(lastExtensionValues.countryClass));
          }

          requestAnimationFrame(() => {
            isExtensionUpdate = true;
            updates.forEach(update => update());
            applyToggleStates();
            setTimeout(() => {
              isExtensionUpdate = false;
            }, 50);
          });
        });
      }, 16);
    };

    observer = new MutationObserver(debouncedUpdate);

    observer.observe(targetNode, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['src', 'srcset', 'data-src', 'data-srcset', 'class', 'style', 'alt'],
      attributeOldValue: false,
    });
  }

  function initializeExtension() {
    const start = () => {
      loadSettings()
        .catch((error) => {
          console.warn('CloakChess failed to load settings:', error);
        })
        .finally(() => {
          currentGameId = getGameIdFromUrl();
          updateAllElements();
          retryUpdate();
        });
    };

    if (document.readyState === "complete" || document.readyState === "interactive") {
      requestAnimationFrame(start);
    } else {
      window.addEventListener("DOMContentLoaded", () => {
        requestAnimationFrame(start);
      }, { passive: true });
    }
  }

  initializeExtension();
  overrideHistoryMethods();
  startGameIdPolling();

  function updateAllElements() {
    if (!selectedUser) {
      selectedUser = getRandomUser();
    }


    lastExtensionValues = {
      username: selectedUser.username,
      rating: selectedUser.rating,
      profilePic: selectedUser.profilePic,
      title: selectedUser.title,
      countryClass: selectedUser.countryClass
    };

    isExtensionUpdate = true;
    applyToggleStates();
    monitorDomChanges();

    setTimeout(() => {
      isExtensionUpdate = false;
    }, 100);

    console.log("🎮 Applied player data:", selectedUser.username, selectedUser.rating);
  }

  function retryUpdate(attempt = 0) {
    if (attempt > 20) return;

    window.setTimeout(() => {
      updateAllElements();
      retryUpdate(attempt + 1);
    }, attempt < 5 ? 150 : 500);
  }

  window.__cloakChessRefresh = () => {
    loadSettings()
      .catch(console.warn)
      .finally(() => {
        scheduleUpdate();
        retryUpdate();
      });
  };
})();
