# 🎵 Roastify

Get roasted based on your Spotify listening history! A fun web application that analyzes your music taste and delivers personalized roasts.

## ✨ Features

- **Interactive Landing Page** with animated grid background that follows cursor movement
- **Spotify Integration** - Connect your Spotify account or paste playlist URLs
- **Beautiful UI Components** - Custom animated buttons, text effects, and backgrounds
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern Tech Stack** - Built with Next.js 16, React 19, and TypeScript

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 16.0.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.17
- **Animations**: 
  - Motion (Framer Motion) 12.23.24
  - GSAP 3.13.0
  - Three.js 0.167.1 for 3D effects
- **UI Components**: 
  - Radix UI primitives
  - Custom animated components
  - Face detection with face-api.js

### Backend
- **Runtime**: Node.js
- **Status**: In development

## 📁 Project Structure

```
roastify/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages
│   │   ├── login/          # Login/connection page
│   │   ├── roast/          # Roast results page
│   │   └── api/            # API routes
│   ├── components/         # Reusable components
│   │   ├── ui/            # UI component library
│   │   ├── GridScan.tsx   # Interactive 3D grid background
│   │   └── NavBar.tsx     # Navigation component
│   └── lib/               # Utility functions
├── backend/                # Backend services (in development)
└── secrets/               # Environment variables and secrets
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd roastify
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env.local in frontend directory
   cp .env.example .env.local
   # Add your Spotify API credentials
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)


## 🔧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

## 🚧 Roadmap

- [ ] Complete Spotify API integration
- [ ] Implement roasting algorithm
- [ ] Add user authentication
- [ ] Create roast results page
- [ ] Add social sharing features
- [ ] Deploy to production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎵 About

Roastify combines music analysis with humor to create personalized roasts based on your Spotify listening habits. Whether you connect your account or share a playlist, get ready to be entertained by our AI-powered roasting system!

---

Made with ❤️ and lots of ☕