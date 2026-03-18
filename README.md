# Ayush Portfolio

A modern, responsive personal portfolio website for Ayush, showcasing his skills as a Data Analyst and Django Full Stack Developer.

## Project Structure

- `frontend/` - React application (Vercel)
- `backend/` - Node.js/Express server (Render)
- `public/` - Static files

## Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Local Development

#### Frontend
```bash
cd frontend
npm install
npm start
```
Frontend will run at: http://localhost:3000

#### Backend
```bash
cd backend
npm install
npm run dev
```
Backend will run at: http://localhost:5000

## Deployment

### Vercel (Frontend)
1. Push code to GitHub
2. Go to vercel.com and sign in
3. New Project → Import from GitHub
4. Select repository
5. Framework: Create React App
6. Deploy

### Render (Backend)
1. Go to render.com and sign in
2. New Web Service → Connect GitHub repository
3. Runtime: Node
4. Build Command: `cd backend && npm install`
5. Start Command: `cd backend && npm start`
6. Deploy

## Features

- ✨ Dark theme design with cyan accent colors
- 📱 Fully responsive (mobile + desktop)
- ⚡ Smooth animations with Framer Motion
- 🎯 Skills showcase (Data Analysis + Development)
- 🚀 Project portfolio with key impacts
- 📜 Experience and certifications section
- 🎓 Education background
- 📊 Data portfolio highlights
- 🔗 Social media links (GitHub, LinkedIn)
- 📥 CV download ready (add your resume)
- 👤 Profile photo placeholder (add your photo)

## Technologies Used

### Frontend
- React.js
- Styled Components
- Framer Motion
- React Icons

### Backend
- Node.js
- Express.js
- CORS

## Environment Setup

Copy `.env.example` to `.env` and add your values:
```bash
cp .env.example .env
```

## Production Build

```bash
cd frontend
npm run build
```

## License

ISC

## Author

Ayush - Data Analyst & Django Full Stack Developer