# Expense Tracker (MERN Stack)

A full-stack expense tracker with authentication, dashboard summary, and transaction CRUD, built with the MVC pattern.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js (MVC architecture)
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt

## Project Structure

```
expense-tracker/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Business logic (auth, transactions)
│   ├── middlewares/     # JWT auth guard + error handler
│   ├── models/          # Mongoose schemas (User, Transaction)
│   ├── routes/          # Express routers
│   ├── server.js        # App entry point
│   └── .env              # Environment variables
└── frontend/
    ├── src/
    │   ├── api/          # Axios instance with JWT interceptor
    │   ├── components/   # Navbar, forms, cards, list, route guard
    │   ├── pages/         # Login, Signup, Dashboard
    │   ├── App.jsx
    │   └── main.jsx
    └── .env
```

## Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) OR a MongoDB Atlas connection string

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

The backend `.env` is already pre-filled with sensible local defaults:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```
Update `MONGO_URI` if you're using MongoDB Atlas, and change `JWT_SECRET` to a strong random string before any real deployment.

Server runs on **http://localhost:5000**

### 2. Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend `.env` is pre-filled:
```
VITE_API_URL=http://localhost:5000/api
```

App runs on **http://localhost:5173**

## Usage
1. Go to `http://localhost:5173`, you'll be redirected to `/login`.
2. Click "Sign up" to create an account.
3. After signup/login, you'll land on the Dashboard.
4. Add income/expense transactions using the form.
5. Edit or delete any transaction from the list.
6. Totals (Income, Expense, Balance) update automatically.
7. Click "Logout" to end your session.

## API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint     | Access  | Description         |
|--------|--------------|---------|----------------------|
| POST   | /signup      | Public  | Register new user   |
| POST   | /login       | Public  | Login & get token   |
| POST   | /logout      | Private | Logout (client clears token) |
| GET    | /me          | Private | Get logged-in user  |

### Transactions (`/api/transactions`)
| Method | Endpoint    | Access  | Description               |
|--------|-------------|---------|----------------------------|
| GET    | /            | Private | Get all user transactions |
| GET    | /summary     | Private | Get income/expense/balance summary |
| POST   | /            | Private | Create transaction        |
| PUT    | /:id         | Private | Update transaction        |
| DELETE | /:id         | Private | Delete transaction        |

All transaction routes require `Authorization: Bearer <token>` header.

## Notes
- Passwords are hashed with bcrypt before saving.
- JWT token is stored in `localStorage` on the client and attached to every API request automatically via an Axios interceptor.
- A 401 response automatically clears the stored token and redirects to `/login`.
- No Context API/Redux is used — auth state is read directly from `localStorage`.
