# CloakChess

CloakChess is a Chrome extension that hides or replaces your opponent’s details in your own browser. It leaves both players’ accounts and actual ratings unchanged.

## Account risk

CloakChess does not analyze positions, suggest moves, or play for you. Chess.com’s [Fair Play Policy](https://www.chess.com/legal/fair-play) covers assistance during play. Its [User Agreement](https://www.chess.com/legal/user-agreement) also restricts unauthorized software that changes the site. Page scripts can observe changes to the displayed player details. There is no guarantee of approval or protection from account action.

For rating anxiety, Chess.com offers **Settings → Play → Live → Hide ratings during the game**. See the [Live Chess settings guide](https://support.chess.com/en/articles/8614003-how-do-i-manage-my-live-chess-settings). Check with Chess.com Support before using CloakChess in live games.

## Preview

![CloakChess extension popup](design-sources/preview.png)

## Developer

Developed by Rajan Dhamala.

## Features

- Hide opponent rating, username, avatar, title, country flag, and connection status.
- Replace visible opponent details with a random chess player profile.
- Auto-randomize the replacement player when a new game starts.
- Keep the same replacement player when auto-randomize is disabled or a game is reloaded.
- Follow the opponent row when the board is flipped.
- Restore the original Chess.com player details when CloakChess is disabled.
- Save a custom replacement username, rating, avatar URL, and title.
- Hide recognized player fields during initial page load to reduce flashes of real details.
- Supports Chess.com game URLs and the pre-game online play flow.
- Uses local browser storage for settings.

## Supported Pages

The extension runs on:

- `https://www.chess.com/game/*`
- `https://www.chess.com/play/*`

These match patterns let the extension run both during live games and while Chess.com is preparing a new online game.

## How It Works

`content.css` loads at `document_start` and hides sensitive opponent metadata before Chess.com can visibly paint it. `content.js` identifies the opponent row, replaces or handles each element, and marks it with `data-cloakchess-ready="true"` so the safe value can be shown.

The script initially assumes your player row is at the bottom. It then tracks player identities across board flips. A filtered `MutationObserver` batches player changes once per frame and skips clock and captured-piece updates. Navigation events handle game changes, with a URL check once per second on browsers without the Navigation API. Turning off CloakChess restores the details and disconnects the observer.

## Popup Controls

- `Enable CloakChess`: master switch. Turning it off restores the original Chess.com values.
- `Hide All Opponent Details`: strict mode. Hides all supported opponent metadata.
- `Hide Ratings`: hides the opponent rating.
- `Hide Usernames`: hides the opponent username.
- `Hide Profile Pictures`: hides the opponent avatar.
- `Hide Titles`: hides title labels such as GM, IM, FM, etc.
- `Hide Countries`: hides the country flag.
- `Hide Connections`: hides the connection indicator.
- `Auto-Randomize Players`: chooses a new random replacement player for each new game.
- `Randomize Opponent Now`: immediately chooses a new random replacement player.
- `Replacement Settings`: lets you set a custom username, rating, avatar URL, and title.

## Random vs Custom Replacement

Auto-randomize is the default behavior. When it is enabled, every new game receives a new random replacement player.

Each game keeps its assigned replacement through page reloads. CloakChess keeps only the 20 most recent game assignments in local extension storage.

If you manually edit or save replacement settings, the extension treats that as a custom replacement and disables auto-randomize. Your custom values will keep being used until you turn `Auto-Randomize Players` back on.

When `Auto-Randomize Players` is turned back on, custom-player mode is cleared and future games use random replacement players again.

## Privacy

The extension stores your settings, replacement profiles and up to 20 game IDs with their assigned profiles in Chrome’s local extension storage. It has no analytics or backend.

Displaying a replacement avatar can send a browser image request to `images.chesscomfiles.com` or the HTTPS host you chose. The extension sets `no-referrer` for replacement images. The image host can still receive your IP address and the requested URL. Use only trusted, public image URLs. Turn on **Hide Profile Pictures** to skip loading replacement avatars.

## Permissions

The extension requests these permissions:

- `storage`: saves extension settings locally.

The popup communicates with the declaratively loaded content script. No background worker, broad tab access, or runtime scripting permission is required.

Declarative content-script access is limited to:

- `https://www.chess.com/game/*`
- `https://www.chess.com/play/*`

## Development

Use Node.js 24.15 or newer in the 24.x line to match CI. The supported Node versions are listed in `package.json`. Install the locked dependencies and run the local checks with npm.

```bash
npm ci
npm run lint
npm test
npm run build
```

The tests run against local player-row fixtures without connecting to Chess.com. The build writes the unpacked extension to `dist/`.

CI uses pnpm 10 with `pnpm install --frozen-lockfile`. Both package managers override the build tool’s `css-select` dependency so it can use the patched `css-what` parser. Revisit that override when CRXJS updates its HTML parser.

## Load Locally in Chrome

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select the `dist/` folder.
5. After every build, click the extension reload button in `chrome://extensions`.

Manifest and content script changes require a full extension reload. A normal Chess.com page refresh is not enough.


## Notes for Maintaining Selectors

Chess.com changes its DOM over time. The current selectors target the top/opponent player area using classes and attributes such as:

- `#board-layout-player-top` and `#board-layout-player-bottom`
- `.player-top` and `.player-bottom`
- `.player-tagline`
- `[data-test-element="user-tagline-username"]`
- `[data-cy="user-tagline-rating"]`
- `.cc-country-flag-component`
- `.connection-component`
- `.player-avatar img`

If anonymization stops working, inspect the live Chess.com player row and update the selector lists in `content.js` and the early-hide rules in `content.css`.
