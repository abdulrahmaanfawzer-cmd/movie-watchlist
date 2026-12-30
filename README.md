# Movie Watchlist

## Project Overview

Movie Watchlist is a responsive web application developed using React, TypeScript and Vite. It allows users to browse movies, view movie details, add new movies, edit existing records and delete movies from their watchlist.

This project was developed for the Advanced Client-Side Development coursework.

## Live Deployment

[Visit Movie Watchlist](https://abdulrahmaanfawzer-cmd.github.io/movie-watchlist/)

## GitHub Repository

[View Repository](https://github.com/abdulrahmaanfawzer-cmd/movie-watchlist)

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- Zustand
- HTML5
- CSS3
- JSON
- Git and GitHub
- GitHub Pages

## Features

### Movie Watchlist

- Displays movies using reusable movie cards.
- Shows movie titles, posters, years, genres and ratings.
- Displays whether a movie has been watched.
- Allows users to open individual movie details.

### CRUD Operations

Users can perform the following operations.

- Create a new movie.
- Read movie information.
- Update existing movie details.
- Delete movies from the watchlist.

### Poster Uploads

Users can upload a movie poster directly when adding a movie.

The application supports local image uploads and displays a placeholder when no poster is available.

### Local Storage

Movie changes are saved using browser localStorage.

Added, edited and deleted movies remain saved after refreshing the application in the same browser.

The initial movie data is provided through a JSON file.

### Authentication

The application includes simulated authentication.

- Login form with validation.
- Simulated authentication token.
- Protected routes.
- Logout functionality.
- Session storage for the authentication token.

Authentication is intended for coursework demonstration purposes.

### Form Validation

Forms use controlled React inputs and validation rules.

Validation includes checking required fields and ensuring that numeric values such as years and ratings are valid.

### Responsive Design

The application adapts to different screen sizes.

- Mobile layouts around 375px.
- Laptop layouts around 1280px.
- Responsive movie grids.
- Flexible navigation.
- Responsive forms and images.

### Accessibility

Accessibility features include the following.

- Semantic HTML elements.
- Associated labels for form inputs.
- Visible keyboard focus indicators.
- Alternative text for movie posters.
- ARIA attributes where appropriate.
- Skip navigation link.
- Accessible validation messages.

### Reusable Components

The project includes reusable React components such as the following.

- AppButton
- TextField
- MovieCard
- Layout
- ProtectedRoute

These components help keep the application organised and reduce repeated code.

## Project Structure

```text
public/
  data/
    movies.json
  images/

src/
  components/
    AppButton.tsx
    Layout.tsx
    MovieCard.tsx
    ProtectedRoute.tsx
    TextField.tsx

  pages/
    AddMovie.tsx
    Home.tsx
    Login.tsx
    MovieDetail.tsx
    NotFound.tsx

  services/
    movieService.ts

  store/
    authStore.ts
    movieStore.ts

  types/
    movie.ts

  App.tsx
  App.css
  index.css
  main.tsx

package.json
package-lock.json
vite.config.ts
README.md
```

## Installation and Setup

### Requirements

Install Node.js and npm before running the project.

### 1. Clone the Repository

```bash
git clone https://github.com/abdulrahmaanfawzer-cmd/movie-watchlist.git
```

### 2. Open the Project Folder

```bash
cd movie-watchlist
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 5. Build for Production

```bash
npm run build
```

### 6. Preview the Production Build

```bash
npm run preview
```

### 7. Run ESLint

```bash
npm run lint
```

## How to Use the Application

1. Open the Movie Watchlist homepage.
2. Browse the available movies.
3. Select a movie to view its details.
4. Log in using a username and a password that meets the form validation requirements.
5. Select Add Movie to create a new record.
6. Enter the movie information.
7. Upload a poster if required.
8. Save the movie.
9. Use the movie details page to edit or delete a movie.
10. Log out when finished.

## Data Management

The application retrieves its initial movie data from:

`public/data/movies.json`

The data is fetched using the Fetch API through the movie service.

The service layer simulates asynchronous API operations using promises and a short delay.

Zustand manages shared movie data and authentication state.

Movie changes are stored in localStorage to preserve them across page refreshes.

## State Management

Local React state is used for individual form inputs, validation errors and interface interactions.

Zustand is used for shared application state, including movie records and authentication information.

This approach reduces unnecessary prop passing and allows multiple components to access the same shared data.

## Authentication and Security Limitations

This application implements simulated authentication only. There is no real backend, password hashing or server-side session management.

The login form accepts a valid username and a password of at least four characters. After login, the application generates a simulated token using `fake-token-${Date.now()}`.

### Token Storage

The simulated token is stored in sessionStorage. This normally limits its lifetime to the browser tab session.

### Security Risks

Both sessionStorage and localStorage are accessible to JavaScript running on the page. If a cross-site scripting (XSS) vulnerability allowed malicious JavaScript to run, it could access stored tokens.

A production application should use a real authentication backend and appropriately configured HttpOnly cookies for session management.

### Coursework Limitations

This project uses GitHub Pages for static hosting and does not include a backend capable of issuing and validating secure sessions.

The simulated authentication demonstrates login, logout, protected routes and token handling for coursework purposes. It is unsuitable for production authentication.

Users should avoid entering real passwords or sensitive information.

## Deployment

The application is deployed using GitHub Pages.

[Movie Watchlist Deployment](https://abdulrahmaanfawzer-cmd.github.io/movie-watchlist/)

GitHub Pages hosts the production build as a static website.

## Screenshots

### Homepage

![Movie Watchlist Homepage](docs/screenshots/homepage.png)

### Mobile Layout

![Mobile Layout](docs/screenshots/mobile.png)

### Laptop Layout

![Laptop Layout](docs/screenshots/laptop.png)

### Login Page

![Login Page](docs/screenshots/login.png)

### Add Movie

![Add Movie](docs/screenshots/add-movie.png)

### Movie Details

![Movie Details](docs/screenshots/movie-details.png)

### Lighthouse Accessibility

![Lighthouse Accessibility](docs/screenshots/lighthouse.png)

## Testing

The application has been manually checked through the following activities.

- Creating a movie.
- Editing a movie.
- Deleting a movie.
- Uploading a poster.
- Logging in and logging out.
- Checking form validation.
- Refreshing the application to verify saved data.
- Checking responsive layouts.
- Checking keyboard navigation.
- Running Chrome Lighthouse accessibility checks.

Automated testing with Vitest and React Testing Library is a planned improvement.

## Known Limitations

- Authentication is simulated.
- Movie changes are stored in the user's browser.
- Changes are not shared between different devices.
- Browser storage limits may affect large poster uploads.
- The application does not use a real backend database.

## Reflection

Developing the Movie Watchlist application helped me understand how React and TypeScript can be used together to create a structured client-side application. During development, I learned how to organise a project into components, pages, services, stores and types. This made the application easier to maintain as more features were added.

One of the most useful parts of the project was implementing CRUD functionality. I learned how to create forms that allow users to add and edit records, how to validate input values and how to update shared state after an operation. I also learned that changes stored only in application state can disappear when the page is refreshed. Adding localStorage helped solve this issue for the coursework application.

Using Zustand helped me understand how shared state can be managed across different pages. I used local state for form inputs and validation messages, while Zustand managed movie records and authentication information. This separation made the responsibilities of each part of the application clearer.

Responsive design and accessibility were also important parts of the development process. I adjusted the movie grid for mobile and laptop screen sizes and added keyboard focus styles, form labels and alternative text. Testing the application in Chrome and using Lighthouse helped me identify accessibility issues, including heading hierarchy.

Another challenge was deploying the application to GitHub Pages. I had to consider the application's base path and routing so that pages and images could load correctly from the deployed website. Working with Git also helped me track changes and maintain a meaningful development history.

If I continued this project, I would add automated tests, improve search and filtering, and explore a backend for secure authentication and shared movie storage. Overall, the project strengthened my understanding of client-side development, debugging, accessibility and deployment.

## AI Tool Declaration

AI tools such as Chatgpt were used during development to support the following activities.

- Understanding React and TypeScript concepts.
- Receiving suggestions for component structure.
- Debugging errors.
- Improving CSS responsiveness and accessibility.
- Reviewing coursework requirements.
- Drafting and improving documentation(correcting spelling errors, clear and informative documentation).

The suggestions were reviewed and applied during development. The final application was checked through manual testing.

## Author

Abdul Rahman Fawzer
Advanced Client-Side Development