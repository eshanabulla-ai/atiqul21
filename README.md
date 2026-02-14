# Premium WhatsApp Scheduler

A luxurious, self-hosted web application to schedule WhatsApp messages.

## Features
- **Premium UI**: Dark mode, glassmorphism, and smooth animations.
- **WhatsApp Integration**: Scan QR code to connect your account.
- **Scheduler**: Schedule messages to be sent at specific times.
- **Multi-User**: Admin and User roles.

## 🚀 Easy Deployment (Docker)

1.  **Prerequisites**: Ensure [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) are installed on your server.

2.  **Upload & Run**:
    Transfer the files to your server (or clone the repo), then run:

    ```bash
    chmod +x deploy.sh
    ./deploy.sh
    ```

    The app will handle the build and start automatically.
    - Access at `http://YOUR_SERVER_IP:3000`.

## 🛠️ Local Development

1.  **Install Dependencies**:
    ```bash
    cd server && npm install
    cd ../client && npm install
    ```

2.  **Start Dev Servers**:
    ```bash
    # Terminal 1 (Backend)
    cd server
    npm run dev
    
    # Terminal 2 (Frontend)
    cd client
    npm run dev
    ```

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, WhatsApp-Web.js
- **Database**: SQLite (Prisma ORM)
