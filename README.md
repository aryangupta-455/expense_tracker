# Expense Tracker

A React app for recording income and expenses, viewing transactions, and checking your balance.

## Run locally

### Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm (included with Node.js)

### Install and start

1. Download and extract this repository, or clone it:

   ```sh
   git clone https://github.com/aryangupta-455/expense_tracker.git
   cd expense_tracker
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To create and locally preview a production build, run:

```sh
npm run build
npm run preview
```

To run the linter, use `npm run lint`.

## Data and deployment

Transactions are saved in the browser's local storage on that device and browser. They are not synced between users or devices.

Firebase Hosting configuration is included. Deploying the site is optional and requires the Firebase CLI plus authorization to deploy to the Firebase project configured for this repository. Running the app locally does not require Firebase setup.
