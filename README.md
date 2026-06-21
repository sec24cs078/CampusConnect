# CampusConnect – College Symposium & Event Management Portal

CampusConnect is a premium, full-stack web application designed for colleges to manage and showcase their events, while students can easily discover and register for them. 

## 🚀 Features

- **Role-Based Access Control**: 
  - **Students**: Browse, search, filter, and register for events.
  - **College Admins**: Create, manage events, and track participants.
  - **Super Admin**: Platform-wide analytics and moderation.
- **Modern UI/UX**: Dark mode, glassmorphism, responsive design, and smooth animations using Framer Motion.
- **Dynamic Event Discovery**: Real-time search and category-based filtering.
- **Secure Authentication**: JWT-based authentication with protected routes.
- **Real-time Stats**: Live analytics on all dashboards.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB with Mongoose.
- **Auth**: JSON Web Tokens (JWT).

## 📂 Project Structure

```bash
CampusConnect/
├── client/          # React Frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth & State management
│   │   ├── pages/       # Dashboard & Feature pages
│   │   └── App.jsx      # Main router
├── server/          # Express Backend
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API endpoints
│   ├── controllers/ # Business logic
│   └── index.js     # Entry point
```

## 📝 Documentation

- [Installation Guide](INSTALL.md)
- [API Documentation](API_DOCS.md)

## 📄 License

This project is licensed under the MIT License.
