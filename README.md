# Simple Blog Frontend (React)

A modern React frontend for the Simple Blog system, built with Vite and Axios.

## 🚀 Features
- User Authentication (Login/Register).
- View, Create, Edit, and Delete Blog posts.
- Responsive Design.

## 🛠️ Requirements
- Node.js (v16+)
- npm or yarn

## 📦 Installation & Setup

1. **Clone the repository**.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure API URL**:
   - Open `src/services/api.js`.
   - Change the `API_URL` to point to your local PHP backend:
     ```javascript
     const API_URL = 'http://localhost/api'; // Change this if your backend URL is different
     ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```

## ⚙️ Settings
- **API Configuration**: All API requests are managed in `src/services/api.js`.
- **Authentication**: User state and tokens are managed in `src/context/AuthContext.jsx`.

## 🔗 Dependency
This frontend depends on the [PHP Simple Blog API](https://github.com/MoAjabali/php-simpleAPI-blog).
Make sure the backend is running and the database is migrated before using the app.

---
Developed by [MoAjabali](https://github.com/MoAjabali)
