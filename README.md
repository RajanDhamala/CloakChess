# CloakChess

CloakChess is a Chrome extension for Chess.com live games. It hides or replaces opponent-facing player details so players can focus on the board instead of ratings, names, titles, flags, avatars, or connection indicators.

The extension is built for players who want a calmer game experience, reduce rating anxiety, and avoid judging moves based on opponent identity.

## Developer

Developed by Rajan Dhamala.

This project was created as a focused browser extension for Chess.com players who prefer privacy-first, distraction-free games. The implementation is intentionally lightweight: it runs only on Chess.com game/play pages, stores settings locally in the browser, and does not send player data to an external server.

## Features

- Hide opponent rating, username, avatar, title, country flag, and connection status.
- Replace visible opponent details with a random chess player profile.
- Auto-randomize the replacement player when a new game starts.
- Save a custom replacement username, rating, avatar URL, and title.
- Prevent the real opponent details from flashing during game load or route changes.
- Supports Chess.com game URLs and the pre-game online play flow.
- Uses local browser storage for settings.

## Supported Pages

The extension runs on:

- `https://www.chess.com/game/*`
- `https://www.chess.com/play/*`

These match patterns let the extension run both during live games and while Chess.com is preparing a new online game.

## How It Works

`content.css` loads at `document_start` and hides sensitive opponent metadata before Chess.com can visibly paint it. `content.js` then replaces or handles each element and marks it with `data-cloakchess-ready="true"` so the safe value can be shown.

The script watches Chess.com's changing DOM with a `MutationObserver`, patches browser history route changes, and polls the current game id as a fallback. This keeps anonymized values applied when Chess.com re-renders the player row or starts a new game.

## Popup Controls

- `Enable CloakChess`: strict mode. Hides all supported opponent metadata.
- `Anonymize Ratings`: hides the opponent rating.
- `Anonymize Usernames`: hides the opponent username.
- `Anonymize Profile Pictures`: hides the opponent avatar.
- `Hide Titles`: hides title labels such as GM, IM, FM, etc.
- `Hide Countries`: hides the country flag.
- `Hide Connections`: hides the connection indicator.
- `Auto-Randomize Players`: chooses a new random replacement player for each new game.
- `Randomize Opponent Now`: immediately chooses a new random replacement player.
- `Replacement Settings`: lets you set a custom username, rating, avatar URL, and title.

## Random vs Custom Replacement

Auto-randomize is the default behavior. When it is enabled, every new game receives a new random replacement player.

If you manually edit or save replacement settings, the extension treats that as a custom replacement and disables auto-randomize. Your custom values will keep being used until you turn `Auto-Randomize Players` back on.

When `Auto-Randomize Players` is turned back on, custom-player mode is cleared and future games use random replacement players again.

## Privacy

CloakChess does not collect, transmit, sell, or share user data.

The extension stores settings locally using Chrome extension storage, including toggle states and optional replacement values such as username, rating, avatar URL, and title. These values stay in the user's browser.

No analytics, remote API calls, tracking scripts, or external servers are used by this extension.

## Permissions

The extension requests these permissions:

- `storage`: saves extension settings locally.
- `activeTab`: allows popup actions to communicate with the active Chess.com tab.
- `scripting`: allows the background script to inject the content script on Chess.com game/play page loads.

Host permissions are limited to:

- `https://www.chess.com/game/*`
- `https://www.chess.com/play/*`

## Development

Install dependencies:

```bash
npm install
```

Run lint:

```bash
npm run lint
```

Build the extension:

```bash
npm run build
```

The Chrome-loadable extension output is written to:

```text
dist/
```

## Load Locally in Chrome

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select the `dist/` folder.
5. After every build, click the extension reload button in `chrome://extensions`.

Manifest and content script changes require a full extension reload. A normal Chess.com page refresh is not enough.


## Notes for Maintaining Selectors

Chess.com changes its DOM over time. The current selectors target the top/opponent player area using classes and attributes such as:

- `#board-layout-player-top`
- `.player-top`
- `.player-tagline`
- `[data-test-element="user-tagline-username"]`
- `[data-cy="user-tagline-rating"]`
- `.cc-country-flag-component`
- `.connection-component`
- `.player-avatar img`

If anonymization stops working, inspect the live Chess.com player row and update the selector lists in `content.js` and the early-hide rules in `content.css` and `public/content.css`.
