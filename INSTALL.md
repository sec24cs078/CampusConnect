# Installation Guide

Follow these steps to set up CampusConnect locally.

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

## 1. Clone the repository
```bash
git clone <repository-url>
cd CampusConnect
```

## 2. Setup Backend
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory with the following:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campusconnect
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

## 3. Seed the Database (Optional but Recommended)
Populate the database with sample users and events:
```bash
node seeder.js
```

## 4. Setup Frontend
```bash
cd ../client
npm install
```

## 5. Running the Application
### Start Backend
```bash
cd server
npm start
```
### Start Frontend
```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173`.
