# Savour House — Restaurant Page

A responsive restaurant website built with HTML, CSS, JavaScript, and Webpack. The project allows visitors to explore the restaurant, browse available meals, and find contact information.

## Live Demo

[Visit Savour House](https://lhastbhorne.github.io/restaurant/)

## Features

- Home page with a restaurant introduction.
- Menu page displaying meals, images, and prices.
- Contact page with restaurant contact information.
- Dynamic page rendering using JavaScript.
- Navigation between pages without reloading the browser.
- Responsive layout for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Webpack
- npm

## Project Structure

```text
restaurant/
├── src/
│   ├── images/
│   ├── pages/
│   │   ├── home.js
│   │   ├── menu.js
│   │   └── contact.js
│   ├── index.html
│   ├── index.js
│   └── style.css
├── dist/
├── package.json
├── webpack.config.js
└── README.md
```

## Getting Started

To run this project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/lhastbhorne/restaurant.git
   ```

2. Navigate into the project folder:

   ```bash
   cd restaurant
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npx webpack serve
   ```

5. Open the local address displayed in your terminal.

## Production Build

To generate an optimised production build:

```bash
npx webpack --mode production
```

The generated files are placed inside the `dist` directory.

## Deployment

This project is deployed using GitHub Pages.

## Author

**Arel**

GitHub: [@lhastbhorne](https://github.com/lhastbhorne)

---

Built as part of [The Odin Project](https://www.theodinproject.com/) curriculum.