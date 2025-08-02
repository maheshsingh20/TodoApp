# MERN Todo Application

A full-stack Todo application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication and task management.

## 🚀 Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes
- Session management with localStorage and HTTP-only cookies

### 📋 Task Management
- Create, read, update, and delete tasks
- Mark tasks as completed/incomplete
- View all users' tasks
- Filter tasks by:
  - All tasks
  - My tasks only
  - Completed tasks
  - Incomplete tasks
- Ownership-based permissions (users can only edit/delete their own tasks)
- Real-time timestamps for creation and updates

### 🎨 User Interface
- Modern, responsive design with Tailwind CSS
- Clean and intuitive interface
- Form validation with error handling
- Loading states and user feedback
- Task ownership indicators
- Conditional action buttons

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

## 📁 Project Structure

```
mern-todo-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── ownership.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── PrivateRoute.js
    │   │   ├── TaskCard.js
    │   │   └── TaskForm.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   └── Dashboard.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mern-todo-app
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure backend environment**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mern-todo-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Configure frontend environment**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   GENERATE_SOURCEMAP=false
   ```

### Running the Application

1. **Start MongoDB**
   - Local installation: `mongod`
   - Docker: `docker run -d --name mongodb -p 27017:27017 mongo:latest`
   - Or use MongoDB Atlas (cloud)

2. **Start the backend server**
   ```bash
   cd backend
   npm run dev  # Development mode with nodemon
   # or
   npm start    # Production mode
   ```

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile

### Task Routes
- `GET /api/tasks` - Get all tasks (with optional filters)
- `GET /api/tasks/:id` - Get specific task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task (owner only)
- `PATCH /api/tasks/:id/toggle` - Toggle task completion (owner only)
- `DELETE /api/tasks/:id` - Delete task (owner only)

### Query Parameters for GET /api/tasks
- `filter=my-tasks` - Get only current user's tasks
- `completed=true` - Get only completed tasks
- `completed=false` - Get only incomplete tasks

## 🔒 Security Features

- **Password Security**: Passwords are hashed using bcrypt with salt rounds of 12
- **JWT Authentication**: Tokens expire in 7 days
- **Protected Routes**: API endpoints and frontend routes are protected
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Properly configured for security
- **Ownership Control**: Users can only modify their own tasks

## 🎯 Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Tasks**: Use the form to create new tasks with title and optional description
3. **View Tasks**: Browse all tasks or filter to see specific categories
4. **Manage Tasks**: Edit, complete, or delete your own tasks
5. **Collaborate**: View tasks from other users (read-only)

## 🚀 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. **Environment Variables**:
   ```env
   MONGODB_URI=your-mongodb-connection-string
   JWT_SECRET=your-production-jwt-secret
   NODE_ENV=production
   FRONTEND_URL=your-frontend-domain
   ```

2. **Build Command**: `npm install`
3. **Start Command**: `npm start`

### Frontend Deployment (Vercel/Netlify)

1. **Environment Variables**:
   ```env
   REACT_APP_API_URL=your-backend-api-url
   ```

2. **Build Command**: `npm run build`
3. **Output Directory**: `build`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **CORS Errors**
   - Check backend CORS configuration
   - Verify frontend URL in backend environment

3. **Authentication Issues**
   - Clear localStorage/cookies
   - Check JWT secret configuration
   - Verify token expiration

4. **Build Errors**
   - Run `npm install` to ensure dependencies
   - Check Node.js version compatibility
   - Clear npm cache if needed

## 📧 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/your-repo/issues) on GitHub.