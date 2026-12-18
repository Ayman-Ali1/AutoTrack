# AutoTrack

A web app for vehicle and driver records. You can search people by name or licence number, search vehicles by registration, and register new vehicles and owners. The data lives in a Supabase (PostgreSQL) database.

![AutoTrack screenshot](images/screenshot.png)

## Features
- **People search**: partial and case-insensitive search by name or licence number
- **Vehicle search**: search by registration, showing the owner (or "Unknown owner")
- **Add a vehicle**: find or create an owner, then register a vehicle to them, with duplicate checks
- Input validation with clear error messages and highlighted fields
- Responsive layout for mobile screens (under 500px)
- 100% Lighthouse accessibility score on every page, desktop and mobile
- Reset button that restores the database to its original data

## Tech
HTML · CSS · JavaScript · Supabase (PostgreSQL) · Playwright

## Testing
60+ end-to-end **Playwright** tests cover all three pages: searching, validation, adding owners and vehicles, duplicate prevention, and reset.

    npm install
    npx playwright install
    npx playwright test


## Running locally
1. Clone the repo
2. Open the folder in VS Code
3. Start **Live Server** on `index.html`

## More detail
The full list of tests, Lighthouse screenshots and responsive layout screenshots are in [docs/marking-notes.md](docs/marking-notes.md).

## About
Built for the COMP1004 coursework at the University of Nottingham.