# Users App

A user management app with full CRUD: create, view, edit and delete
users. Data is stored on a mock REST API. A learning project.

🔗 Live demo: https://iaroslav-tereshchenko.github.io/users-management-app/

## Features

- List of users loaded from a REST API
- Create a user with a validated form (name, city, email, avatar)
- Edit a user in a modal dialog
- Delete a user with a confirmation prompt

## Tech stack

HTML, CSS, vanilla JavaScript,
[MockAPI](https://mockapi.io) as a fake backend

## What I practiced

- CRUD with `fetch`: GET, POST, PUT and DELETE requests, JSON bodies,
  headers, `async/await`, `try/catch`
- Native form validation (`required`, `type="email"`) and reading form
  data with `FormData` + `Object.fromEntries`
- Native `<dialog>` element (`showModal`, `close`, `::backdrop`)
- Event delegation for edit and remove buttons
- Rendering a list from API data and keeping local state in sync
- Building DOM elements and forms dynamically

## Note

The data lives on a free public mock API, so it is shared between all
visitors and can be reset or unavailable at any time.

## Possible improvements

- Prefill the edit form with the current user data
- Show errors and loading states in the UI instead of the console
- Validate the API response status (`response.ok`)
- Sanitize user data before rendering

![Users app](screenshots/preview1.webp)
![Users app](screenshots/preview2.webp)
