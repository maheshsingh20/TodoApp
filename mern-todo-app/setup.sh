#!/bin/bash

echo "🚀 Setting up MERN Todo Application..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Setup backend
echo "🔧 Setting up backend..."
cd backend
npm install
echo "✅ Backend dependencies installed"

# Setup frontend
echo "🎨 Setting up frontend..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"

cd ..

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Start MongoDB: mongod"
echo "   OR use Docker: docker run -d --name mongodb -p 27017:27017 mongo:latest"
echo ""
echo "2. Create backend/.env file with:"
echo "   PORT=5000"
echo "   MONGODB_URI=mongodb://localhost:27017/mern-todo-app"
echo "   JWT_SECRET=your-super-secret-jwt-key"
echo "   NODE_ENV=development"
echo ""
echo "3. Create frontend/.env file with:"
echo "   REACT_APP_API_URL=http://localhost:5000/api"
echo ""
echo "4. Start the application:"
echo "   npm run dev    # Runs both frontend and backend"
echo "   OR"
echo "   npm run server # Backend only"
echo "   npm run client # Frontend only"
echo ""
echo "📱 Access the app at: http://localhost:3000"