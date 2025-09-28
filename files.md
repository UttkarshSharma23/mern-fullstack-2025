# 📦 Project Dependencies

This document keeps track of all required dependencies for the project.  
Dependencies are grouped into **Backend** and **Frontend** sections for clarity.

---

## 🖥️ Backend

| Package        | Purpose                                                                 |
|----------------|-------------------------------------------------------------------------|
| **bcrypt**     | For hashing and comparing passwords securely.                           |
| **cloudinary** | Cloud storage & management for images/videos.                           |
| **cookie-parser** | Parse cookies attached to the client request.                       |
| **cors**       | Enable Cross-Origin Resource Sharing (CORS).                            |
| **dotenv**     | Load environment variables from `.env` files.                           |
| **express**    | Web framework for building APIs and server logic.                       |
| **i**          | Utility library for string transformations/localization (optional use). |
| **jsonwebtoken** | Generate and verify JWT tokens for authentication.                   |
| **mongoose**   | MongoDB object modeling for Node.js.                                    |
| **multer**     | Middleware for handling `multipart/form-data` (file uploads).           |
| **nodemon**    | Auto-restarts the server on file changes (development use).             |
| **npm**        | Package manager for JavaScript dependencies.                            |

---

## 🎨 Frontend

| Package              | Purpose                                                               |
|----------------------|-----------------------------------------------------------------------|
| **@reduxjs/toolkit** | Simplified state management with Redux.                               |
| **axios**            | Promise-based HTTP client for API requests.                           |
| **class-variance-authority** | Utility for managing class variance (for Tailwind styling).  |
| **clsx**             | Utility for conditional classNames.                                   |
| **lucide-react**     | Beautiful icons for React applications.                               |
| **react**            | Core React library.                                                  |
| **react-dom**        | React’s DOM rendering package.                                       |
| **react-router-dom** | Routing library for React applications.                              |
| **tailwind-merge**   | Utility for merging Tailwind CSS classes without conflicts.           |
| **tailwindcss-animate** | Animations utility for Tailwind CSS.                             |

---

## ⚙️ Notes
- Use **`npm install <package-name>`** to install backend dependencies.  
- Use **`npm install <package-name>`** in the `frontend/` directory for frontend dependencies.  
- For dev-only dependencies (e.g., `nodemon`), install with `npm install -D <package-name>`.  

---
