# Edward Odero - portfolio

A front-end portfolio built with plain HTML, CSS and JavaScript. No framework, no build step, no backend and no API keys.

There are two pages:

- `index.html` is the loading page: a small line-drawn robot whose eyes react while a bar fills. At 100% the brackets open, WELCOME appears and the site goes to `home.html` by itself.
- `home.html` is the portfolio. It has a 3D robot (ALIOX) that follows the cursor and answers in a terminal chat, a HOME menu at the bottom right, and four full-page views: About, Skills, Projects and Contact. A settings tab on the right edge controls sound and ALIOX's speed.

## Running it

Do not open the files by double-clicking them. Browsers treat a page opened that way as unsafe for pictures drawn in 3D, so the About pictures will not show. Serve the folder instead, from the project folder:

    python -m http.server 8000      then open http://localhost:8000
    npx serve                       or this one
    cd server && go run .           or the small Go server, http://localhost:8080

The Go server in `server/` only hands out the files. It has no chat backend and needs no keys. `PORT` and `SITE_DIR` can be set as environment variables.

## Where to change things

Each page has its own HTML, CSS and JS, and the text and numbers live in small data files, so most edits never touch the logic.

| To change | Edit |
| --- | --- |
| Loading page | `index.html`, `css/loader.css`, `js/loader.js` (`MIN_TIME`, `WELCOME_TIME`) |
| ALIOX's words and the chat buttons | `js/chat-content.js` |
| About panels (text and pictures) | `js/about-data.js` |
| Projects on the helix | `js/projects-data.js` |
| Skills and their logos | `js/skills-data.js`, `js/skills-icons.js` |
| Contact channels | `js/contact-data.js` |
| Menu social links | `js/menu.js` (`LINKS`) |
| Header, stats and rolling words | `home.html`, `css/home.css`, `js/home.js` |

Behaviour files, which rarely need editing: `js/robot.js` (3D robot), `js/chat.js` (terminal), `js/menu.js` (HOME menu and views), `js/about.js`, `js/projects.js`, `js/skills.js`, `js/contact.js`, `js/settings.js` and `js/sound.js`.

## Things to add

- `assets/cv.pdf`, your resume, for the Contact page.
- Your email, phone and WhatsApp number in `js/contact-data.js`. They are still placeholders.
- Pictures:
  - `assets/about/`: `gophercon`, `me`, `zone01`, `school`, `bootcamp`, `offkeys`.
  - `assets/projects/`: `wapi`, `satgate`, `star-hunters`, `edu-flix`, `tinah-cosmetics`, `profile-engine`, `portfolio`.
  - The extension must match the real file exactly (`.jpg`, `.jpeg` or `.png`). A missing picture leaves a plain card and prints a warning in the browser console.
- A card whose picture fits the card best is about 4 wide to 3 high. About cards show the whole picture; add `fit: 'cover'` to a frame to fill and crop instead.

## How it works

- **Layout:** the home page is a fixed 1475 x 720 stage that `js/home.js` scales to fit the window.
- **Views:** About, Skills, Projects and Contact are overlays. Each exposes `window.<name>View` with `open`, `close` and `isOpen`, and the menu opens one at a time.
- **Robot:** Three.js (r147, in `assets/vendor`) builds ALIOX from the head outline and pictures in `js/robot-data.js`.
- **Chat:** ALIOX is a scripted menu, not an AI. It types the text in `chat-content.js`, and its speed follows the settings panel.
- **About:** a point-cloud portrait and a ring of glass panels, drawn with Three.js.
- **Projects:** a CSS 3D helix you can drag to spin.
- **Skills:** an exploded isometric stack drawn on a canvas, with technology logos from the Simple Icons set.
- **Contact:** signal rings on a canvas. The email form opens the visitor's own mail app, and nothing is sent from the page. Dev.to articles and GitHub repositories are read from their public APIs and cached for the session.
- **Project count:** the home page counts your non-fork repositories on GitHub (`Eddy-Odero`), so it grows by itself. It shows `--` if GitHub cannot be reached.
- **Sound:** made in the browser with the Web Audio API, no audio files. It is off by default and needs the visitor's first click or key press. Choices are saved in `localStorage` under `portfolio-settings`.
- **Performance:** the saved `tier` value (high, med or saver) and the `?calm` address option lower the effects on slow devices.

## Credits

Technology logos are from [Simple Icons](https://simpleicons.org) (CC0). Fonts are from Google Fonts. 3D is by [Three.js](https://threejs.org).