# Food Corner — CS-181 Website Assignment

**Student:** Shahid Iqbal  
**Registration No.:** 2602972  
**Section:** [Enter your section]  
**Topic:** Food Corner  
**Repository:** `cs181-website-2602972`

## Project description

Food Corner is a responsive, multi-page restaurant website concept. Visitors can learn about the project, browse a food menu loaded from a JSON file, search and filter dishes, switch between light and dark themes, and test a validated contact form.

## Pages

- `index.html` — Home page and introduction.
- `about.html` — Story, values, sample opening-hours table and an external food-safety resource.
- `gallery.html` — Menu cards generated from `data/items.json`, with live search and category filtering.
- `contact.html` — Accessible contact form with front-end validation and inline feedback.

## Features

- **HTML:** semantic page structure, consistent navigation, accessible labels, meaningful image alternatives, a data table, external link and same-page anchor.
- **CSS:** one shared external stylesheet, CSS variables, Flexbox navigation, Grid cards, hover/focus states, sticky header and mobile-first responsive breakpoints.
- **JavaScript:** mobile navigation toggle, dark mode saved in `localStorage`, JSON `fetch()` using `async`/`await` and `try`/`catch`, dynamic DOM card creation, search and category filter, form validation, array `map()` / `filter()` / `reduce()`, and browser online/offline events.
- **JSON:** six menu objects with more than four properties each.

## Run locally

1. Open this project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. In the VS Code Explorer, right-click the root `index.html` file and choose **Open with Live Server**.
4. Use the navigation bar to open the other pages. The menu uses `fetch()`, so run it through Live Server rather than opening the HTML files directly with `file://`.

## GitHub Pages deployment

After pushing the project to the public repository:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. When GitHub Pages finishes publishing, the expected site address is:

   `https://shahidiqbal990.github.io/cs181-website-2602972/`

Check the Pages settings and the published page before submitting the live URL.

## Screenshots to add before submission

Capture genuine screenshots from your own browser after running the site. Add a desktop screenshot (wide browser window) and a mobile screenshot (360–390 px viewport) to a `screenshots/` folder, then embed them here. This is part of the assignment evidence; do not use mock screenshots.

Example Markdown after adding the files:

- `![Desktop website](screenshots/desktop.png)`
- `![Mobile website](screenshots/mobile.png)`

## Submission reminders

- Personalize the section field above and make sure you can explain the code in your own words.
- Add genuine desktop and mobile screenshots after testing.
- The assignment brief requires at least 20 meaningful commits spread across at least 5 different days. Check with your instructor about the short deadline; do not backdate or fake commits.

## Learning and AI-use note

An AI assistant was used to help scaffold and explain parts of the initial HTML, CSS and JavaScript. The student should review, personalize, test and understand the code before submission, and be ready to explain the page structure, styling, JSON fetch, DOM creation, filtering, local storage and form validation during the viva.

## Credits

- Illustrations in `images/` are original SVG assets created for this student project.
- Google Fonts: DM Sans and Playfair Display.
- External food-safety reference: World Health Organization, [Food safety](https://www.who.int/health-topics/food-safety).
Currently learning HTML, CSS and JavaScript.