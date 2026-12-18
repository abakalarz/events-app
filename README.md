# Events App

A React front end for the WBS Coding School Events API. You can browse events, sign up, sign in, create your own events and delete the ones you created.

## Features

- **Home:** all events as cards, sorted by date (`GET /api/events`)
- **Event details:** full event data on `/events/:id`, with a message for events that do not exist
- **Sign up and sign in:** forms connected to the API; the token is saved in `localStorage`, so you stay signed in after a reload
- **Protected route:** `/create-event` is only available to signed-in users; signed-in users are redirected away from `/signin` and `/signup`
- **Create event:** form that sends `POST /api/events`; the token is added to every request automatically
- **Delete event:** the button is only shown to the person who created the event
- **Loading and error messages** for API and network problems
- **Responsive layout** built with Tailwind CSS

## Tech stack

- React and Vite
- React Router (including protected routes)
- Tailwind CSS
- Context API for the sign-in state

## Getting started

You need Node.js 22.22 or newer.

### 1. Start the API

```bash
git clone git@github.com:WebDev-WBSCodingSchool/events-api.git
cd events-api
npm install
cp example.env .env
npm run seed
npm run dev
```

The API runs on `http://localhost:3001` and its documentation is on `http://localhost:3001/api-docs`.

### 2. Start the front end

In a second terminal:

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

The API address can be changed with the `VITE_API_URL` environment variable. The default is `http://localhost:3001`.

## Pages

| Path | Page | Who can see it |
| --- | --- | --- |
| `/` | Home, list of events | everyone |
| `/events/:id` | Event details | everyone |
| `/signup` | Sign up | signed-out users |
| `/signin` | Sign in | signed-out users |
| `/create-event` | Create event | signed-in users |
| `*` | Page not found | everyone |

## Project structure

```
src/
├── api/api.js              one function for all API requests (adds the token)
├── components/             Navbar, EventCard
├── context/AuthContext.jsx token and current user
├── layouts/                MainLayout, ProtectedLayout, GuestLayout
├── pages/                  Home, EventDetails, SignUp, SignIn, CreateEvent, NotFound
└── App.jsx                 routes
```

## Status and known limitations

- Deployment to Render is not done yet.
- The API does not check who owns an event. The delete button is only hidden in the front end for other users, so a real back end would need to check this itself.
- Editing events is planned as a next step.
- The token is stored in `localStorage`. This is fine for a learning project, but real apps use safer solutions.
