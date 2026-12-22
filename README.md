# Yara Islam, portfolio site

A single page static site. Three things:

- `index.html` the whole site, with its CSS and two small scripts inside it
- `images/` the app screenshots, 38 files, one or two per app
- `README.md` this file

There is no build step and nothing to install. Open `index.html` in a browser and it works. Put the folder on GitHub Pages and it works there too.

## Publish it on GitHub Pages

You need the GitHub account `YaraEslam`. The site address will be either `https://yaraeslam.github.io` (for a repo named `YaraEslam.github.io`) or `https://yaraeslam.github.io/<repo-name>` (for any other repo name).

### Step 1: create the repository

1. Go to https://github.com/new
2. Repository name: `YaraEslam.github.io` for the short address, or any other name such as `portfolio`.
3. Set it to **Public**. GitHub Pages is free on public repos. A private repo needs a paid plan.
4. Do not add a README or a .gitignore, leave those boxes empty.
5. Click **Create repository**.

### Step 2: upload the files

1. On the new repo page, click **uploading an existing file** (or go to `https://github.com/YaraEslam/<repo-name>/upload/main`).
2. Drag in `index.html`, `README.md` and the whole `images` folder. `index.html` and `README.md` must sit at the top level of the repo, and the folder must keep the name `images`.
3. Click **Commit changes**.

If the browser will not take a folder, upload `index.html` and `README.md` first, then open the repo, click **Add file** then **Upload files**, drag the `images` folder in, and commit.

### Step 3: turn on Pages

1. In the repo, open **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, pick `main` and the folder `/ (root)`. Click **Save**.
5. Wait one to two minutes. The Pages panel shows the live address when it is ready. It is `https://yaraeslam.github.io` for the `YaraEslam.github.io` repo, otherwise `https://yaraeslam.github.io/<repo-name>`.

If you see a 404 right after saving, wait another minute and reload. The first deploy is slow.

### Updating the site later

Edit `index.html` on GitHub (pencil icon), commit, and the page updates in about a minute. To change a screenshot, upload a new file into `images` with the same name and commit. Nothing else to run.

## What is on the page

- Hero: name, headline, one line of positioning, and the contact links.
- Apps: 21 apps, grouped by what they do, each with its store screenshots and its store links.
- A case study block on taking over existing apps.
- Skills.
- Contact footer.

## The apps, and where their links stand

Seventeen apps have a live store link: Fidelity, HAMS, Claimly, 3AQAR Now, Plant and Equipment, Khitmah, Quran karim, Quran Words, Holy Quran, SYMZ Capital, Optimal Access, KidsCare Teacher, KidsCare Parents, Hope Water Drivers, RHUH, Quest and Spotkam.

Two do not:

- **KidsCare Attendance.** The Play Store link on the CV no longer opens, and a search of Google Play does not turn it up. The card says so.
- **Camp.** No live listing was found, and the CV link for it pointed at a Google Drive file that does not exist. The card says so.

Every store link was opened and its page title checked against the app name on 22 December 2026. If an app is ever removed from a store, delete that link from the card and leave the card in place.

## Screenshots

Each app has one or two screenshots taken from its own store page: the first ones the listing shows. They are resized to 300 pixels wide, compressed as JPEG, and sit in `images`. They are loaded lazily, so the page still opens fast.

Some listings only publish marketing style images, so a few cards show those rather than a plain app screen: Claimly, HAMS, Quran karim and Spotkam. That is what those stores show; nothing was added or mocked up.

To swap one, save the new image into `images` at 300 pixels wide with the same file name, or edit the `src` in the card.

## Before you publish, check these

- **LinkedIn URL.** It is `https://www.linkedin.com/in/yara-islam-484761145/`. Open it once and confirm it lands on your profile.
- **Email.** It is `yaraaislam10@gmail.com`. If you would rather use a different address, change it in the two places it appears (the hero button and the footer).
- **SYMZ Capital.** The Play and App Store pages describe it as an employee and sales management app, so the card says that. The CV called it an investment app. If the CV wording is the one you want, change the line.
- **Copy.** Everything is in the first person. Read it once and change anything that does not sound like you. Keep it plain. Avoid adding numbers, ratings or client names that you cannot back up.

## Adding an app card

Copy one `<li class="card reveal">` block in the right group and change the name, the one line description, the platforms line and the store links. Put the screenshots in `images` and point the two `<img>` tags at them. Keep the `class` names as they are, including `reveal`, and keep the `width` and `height` numbers matching the real image so the card does not jump while loading.

## Notes

- No external fonts, no frameworks, no tracking. The page loads from its own folder.
- Light and dark follow the reader's system setting. The button in the header switches it by hand and remembers the choice.
- Motion is small: cards and blocks fade up once as they come into view, buttons and cards lift slightly on hover, and the theme change eases. Nothing moves on its own. Readers who ask their system for reduced motion get no animation at all, and with JavaScript off every part of the page is visible.
- The layout is mobile first and tested at 375 pixels wide and at 1280 pixels wide.
