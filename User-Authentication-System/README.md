# Full-Stack User Authentication System

A complete full-stack User Authentication System with a modern and highly attractive glassmorphism UI, suitable for a professional internship project. 

## Features
* **User Registration (Sign Up)**: Allows users to create a new account with a name, email, and password. Validates duplicate emails.
* **User Login**: Allows users to log in securely using bcryptjs password hashing.
* **Protected Dashboard**: A private dashboard route that can only be accessed by authenticated users.
* **Session Management**: Secure session-based authentication using `express-session`.
* **Flash Messages**: Displays user-friendly success and error messages cleanly.
* **Modern UI**: Uses advanced CSS3 for a premium glassmorphism aesthetic with gradient backgrounds and smooth hover effects.

## Technologies Used
* **Node.js** & **Express.js** (Backend Server & API)
* **MongoDB** & **Mongoose** (Database & ODM)
* **EJS** (Embedded JavaScript Templating Engine)
* **bcryptjs** (Password hashing)
* **express-session** (Session storage)
* **CSS3** (Styling)

## Prerequisites
Make sure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v14 or higher)
* [MongoDB](https://www.mongodb.com/) (Local installation or a MongoDB Atlas URI)

## Installation & Setup

1. **Clone the repository** (or download the files).
2. **Open a terminal** and navigate to the project directory.
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables**:
   Create a `.env` file in the root directory (or use the provided `.env.example` as a reference) and add the following:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/user-auth-system
   SESSION_SECRET=your_super_secret_key_change_this_in_production
   ```

5. **Start MongoDB (using MongoDB Atlas)**:
   This project is configured to use MongoDB Atlas (a free cloud database) to avoid local setup issues.
   To get your connection string:
   1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
   2. Build a new free cluster (M0 Sandbox).
   3. Under "Database Access", create a new database user and save the username and password.
   4. Under "Network Access", allow access from anywhere (`0.0.0.0/0`).
   5. Go back to "Database", click **Connect**, then click **Connect your application**.
   6. Copy the connection string.
   7. Replace the `MONGODB_URI` in your `.env` file with this string, replacing `<password>` with the password you created in step 3.

6. **Run the application**:
   ```bash
   npm start
   ```
   *For development with auto-restart, you can run `npm run dev` (requires `nodemon` installed globally).*

## Usage
* Open your browser and go to `http://localhost:3000`.
* You will be redirected to the login page.
* Click "Don't have an account? Sign up" to create a new user.
* Log in with your new credentials to access the protected dashboard.
* From the dashboard, you can securely log out.

## License
ISC
