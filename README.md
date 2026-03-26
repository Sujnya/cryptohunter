# CryptoTrack : Crypto Currency Price Tracker with Portfolio Manager

CryptoTrack is a full-stack real-time cryptocurrency price tracker and portfolio manager. It allows users to view live crypto prices, add coins to a personal watchlist, manage a personal investment portfolio, and visualize asset allocations and profit/loss values dynamically.

## Features
- **Real-Time Prices:** Fetch live cryptocurrency data seamlessly using the CoinGecko API.
- **User Authentication:** Secure JWT-based registration and login system.
- **Portfolio Management:** Add, track, and remove your custom crypto holdings (keeps track of buy price, quantity, and calculates net profit or loss based on real-time data).
- **Watchlist:** Keep an eye on your favorite coins in a personalized dashboard.
- **Reporting:** Export your entire portfolio summary to a clean PDF in one click.

## Tech Stack
- **Frontend:** HTML5, CSS3, React.js, Material-UI, Chart.js / react-chartjs-2
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **APIs and Libraries:** CoinGecko API, Axios, jspdf, bcryptjs, jsonwebtoken

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Set up your Environment Variables:
   - Create a file named `.env` in the `backend` folder.
   - Use the variables outlined in `.env.example`:
     ```env
     NODE_ENV=development
     PORT=5000
     MONGO_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_super_secret_jwt_key
     ```
4. Start the backend:
   ```bash
   npm run server
   ```

### 2. Frontend Setup
1. Open a new terminal in the root project directory.
2. Install frontend dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the React app:
   ```bash
   npm start
   ```
