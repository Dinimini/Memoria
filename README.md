# Memoria

A memory game web application with a Node.js/Express backend and a React/Vite frontend.

---

## Features

- Can upload custom images to server
- board size can accomodate many different number of images

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
- [MongoDB Atlas](https://www.mongodb.com/atlas/database) account (or a local MongoDB server)
- [Git](https://git-scm.com/) (for cloning the repository)

---

## Step-by-Step Launch Instructions

### 1. Clone the Repository

Open **Command Prompt** or **PowerShell** and run:
```sh
git clone https://github.com/Dinimini/Memoria.git
cd Memoria
```

---

### 2. Set Up the Backend (Server)

#### a. Install Dependencies

```sh
cd server
npm install
```

#### b. Configure Environment Variables

Create a file named `.env` in the `server` folder with the following content:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Replace `your_mongodb_connection_string` with your actual MongoDB URI (e.g., from MongoDB Atlas).

#### c. Start the Server

```sh
npm run dev
```
The server will run on [http://localhost:5000](http://localhost:5000).

---

### 3. Set Up the Frontend (Client)

#### a. Open a New Terminal Window/Tab

Navigate to the client folder:
```sh
cd ../client
```

#### b. Install Dependencies

```sh
npm install
```

#### c. Start the Client (Vite Dev Server)

```sh
npm run dev
```
The client will run on [http://localhost:5173](http://localhost:5173) (or another port shown in the terminal).

---

### 4. Play the Game

- Open [http://localhost:5173](http://localhost:5173) in your browser.
- The frontend will communicate with the backend API at [http://localhost:5000](http://localhost:5000).

---

## Notes

- **Do not commit your `.env` file**. It contains sensitive credentials.
- If you use MongoDB Atlas, make sure your IP is whitelisted in the Atlas dashboard.
- If you want to change the number of cards, edit the fetch endpoint in `src/App.jsx`.
- If ports are busy, change the `PORT` in `.env` and update the proxy in `client/vite.config.js`.

---

## Troubleshooting

- **MongoDB connection errors:** Check your MongoDB URI and ensure MongoDB is running.
- **Port conflicts:** Change the port in `.env` or `vite.config.js` and restart the servers.
- **Dependency issues:** Run `npm install` in both `server` and `client` folders.

---

## Folder Structure

```
Memoria/
├── client/         # React/Vite frontend
│   ├── components/     # Reusable React components
│   ├── public/         # Static assets
│   └── src/            # Source files (entry, styles, assets)
│
└── server/         # Node.js/Express backend
    ├── db/             # Database models
    ├── .env            # Environment variables (not committed)
    └── server.js       # Main server file
```

---

## Creator

Balázs Dénes Róbert
