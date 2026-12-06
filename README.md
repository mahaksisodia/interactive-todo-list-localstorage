# Project 02 — Interactive To-Do List with LocalStorage

A responsive task manager built with semantic HTML5, CSS3, and vanilla JavaScript.

## Features
- Add tasks using the Add button or Enter key
- Reject empty task submissions
- Mark tasks as completed and toggle them back to active
- Delete individual tasks
- Persist tasks in browser LocalStorage across page reloads
- Load stored JSON safely using `try/catch`
- Validate saved task data before rendering
- All, Active, and Done filters
- Remaining-task counter and completion progress
- Clear all completed tasks
- Event delegation for task interactions
- Safe user text rendering with `textContent`
- Responsive layout for desktop, tablet, and mobile

## Project structure
```text
interactive-todo-list-localstorage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Run locally
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension, or open it directly in a modern browser.
4. Add a few tasks, mark some complete, then refresh the page to verify persistence.

## Check LocalStorage
Open browser Developer Tools → Application (Chrome) → Local Storage → your page origin. The app stores the task array under the key `taskflow_tasks`.

## Submission checklist
- [ ] Add, complete, undo, and delete tasks
- [ ] Empty task text is rejected
- [ ] Data remains after page reload
- [ ] Invalid stored JSON does not crash the app
- [ ] Remaining counter and filters work
- [ ] User-entered task text is rendered with `textContent`
- [ ] Test with around 10 tasks and in a private/incognito window

## What to submit
The project guide asks for:
- A link to the live app
- A link to the source code
- A short description of how data is saved and loaded

To publish a live app, push this folder to GitHub and deploy it with GitHub Pages or another static hosting service. LocalStorage is browser- and origin-specific, so tasks are stored separately for each browser/device.
