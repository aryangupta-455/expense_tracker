# Expense Tracker

A personal finance tracker built with React. Record income and expenses, review them in a list, check your totals and balance on a summary page, and delete entries. Your data is saved in the browser, so it is still there after a refresh.

**Live Demo:** [https://expense-tracker-bcc70.web.app](https://expense-tracker-bcc70.web.app)
Home Page
<img width="1917" height="875" alt="image" src="https://github.com/user-attachments/assets/d2dfa266-3798-4b1d-b860-9332c6167cbb" />
Add Transaction page
<img width="1917" height="665" alt="image" src="https://github.com/user-attachments/assets/cb2840dd-a324-44af-9148-35bf38bd570d" />
List of transaction
<img width="1917" height="796" alt="image" src="https://github.com/user-attachments/assets/463d6007-cc00-4551-bfe5-0d7e2b1c8ad4" />
Summary age of transactions
<img width="1917" height="742" alt="image" src="https://github.com/user-attachments/assets/b0364ef8-3d50-495c-a3e0-c3b555030a67" />

## Features

- **Add transactions:** enter a title, amount, type (income or expense), and category (Debt, Food, Bills, Travel, Shopping, SkinCare, Miscellaneous)
- **Transaction list:** view all saved transactions in a table
- **Summary page:** total number of transactions, income and expense counts, total income, total expenses, and the current balance
- **Delete transactions:** remove an entry, and the list and summary update immediately
- **Persistent storage:** transactions are saved in `localStorage`, so they survive page refreshes
- **Form validation:** required fields, dropdown choices for type and category, and a minimum amount
- **Multi-page navigation:** Home, Add Transactions, Show Transactions, and Summary pages with React Router

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, HTML, CSS, Bootstrap |
| Routing | React Router |
| State and effects | React Hooks (`useState`, `useEffect`), props |
| Storage | Browser `localStorage` |
| Hosting | Firebase Hosting |
| Version control | Git, GitHub |

## How It Works

- **Single source of truth:** the `transactions` array lives in one parent component (`RoutesPath`). The form, list, and summary pages all receive data from it through props, so they always agree.
- **Adding and deleting:** the form calls an `addTransaction` function passed down as a prop, and the list calls a delete function the same way. Both create a new array instead of changing the old one, so React re-renders correctly.
- **Derived values:** the summary does not store totals in state. It calculates income, expenses, and balance from the `transactions` array on every render using `.filter()` and `.reduce()`, so the numbers can never go out of sync.
- **Persistence:** the initial state is loaded from `localStorage` using a function passed to `useState`, with an empty array as the fallback. A `useEffect` that depends on `transactions` saves the array (with `JSON.stringify`) every time it changes.

## Run Locally

### Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm (included with Node.js)

No API keys or environment variables are needed.

### Install and start

1. Clone the repository, or download and extract it:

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

### Other commands

| Command | What it does |
| --- | --- |
| `npm run build` | Creates a production build in the `dist` folder |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs the linter |

## Data and Deployment

**Data:** transactions are saved in the browser's local storage on that device and browser. They are not synced between users or devices.

**Deployment:** Firebase Hosting configuration is included. Deploying is optional and requires the Firebase CLI plus authorization to deploy to the Firebase project configured for this repository. Running the app locally does not require any Firebase setup.

```sh
npm run build
firebase deploy --only hosting
```

## Future Improvements

- Edit existing transactions
- Filter by type, category, or date
- Charts for spending by category
- Currency formatting for amounts
- Move shared state into React Context
- Sync data across devices with a cloud database

## Author

**Aryan Gupta**
GitHub: [@aryangupta-455](https://github.com/aryangupta-455)
