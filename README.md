# Disaster Preparedness Frontend (React + Tailwind)

This is a frontend prototype for the Disaster Preparedness & Response Education System (DRS).
It uses React and Tailwind CSS for layout and styling.

## Quick start

1. Extract the zip into a folder.
2. In terminal, run:
   ```
   npm install
   npm start
   ```
3. The dev server will run at http://localhost:3000

## Notes about Tailwind

This project includes Tailwind devDependencies in package.json. After `npm install`, tailwind's PostCSS configuration is present (postcss.config.js).
If you see any Tailwind missing errors, run:
```
npx tailwindcss -i ./src/index.css -o ./src/tailwind-output.css --watch
```
but typically `react-scripts start` with postinstall script should initialize properly.

## Structure
- src/components - reusable components
- src/pages - main pages (Home, Login, Dashboards, Modules, Drills, History, E-Kit)
- src/data - sample data for modules and history

Good luck with your project! :)
