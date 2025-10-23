# ConnectTrue - Modern Dating & Social Connection App

**A React + TypeScript portfolio project showcasing a feature-rich dating and social networking application with an interactive tutorial system.**

![ConnectTrue](https://img.shields.io/badge/React-19.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue) ![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF)

---

## 🎯 Features

### Core Features
- 🔍 **Discover** - Browse profiles with AI-powered compatibility insights (powered by Google Gemini)
- 💬 **Messages** - Real-time chat with friends and matches
- 📹 **Live Streaming** - Watch or broadcast live streams
- 👥 **Friends** - Manage connections and friend requests
- 💎 **Rewards System** - Earn gems through daily tasks and activities
- 🔔 **Notifications** - Stay updated with likes, messages, and connections
- 👤 **Profile Management** - Edit profile, manage settings, privacy controls

### ✨ NEW! Interactive Tutorial System
**Auto-playing demo walkthrough** - Perfect for portfolio presentations!
- Automatically launches on first visit
- Highlights and explains each feature step-by-step
- Can be replayed anytime with the **?** button
- Works on mobile, tablet, and desktop
- Remembers completion state using localStorage

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation & Run

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Set up your Gemini API key in .env.local
# VITE_GEMINI_API_KEY=your_api_key_here

# 3. Start development server
npm run dev

# 4. Open http://localhost:5173 in your browser
```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

---

## 🎓 Interactive Tutorial Feature

### How It Works

When someone visits ConnectTrue for the first time, they'll see an **automatic guided tour** that showcases all features:

1. **Welcome Message** - Introduction to the app
2. **Discover Tab** - Browse profiles and AI compatibility
3. **Messages Tab** - Real-time chat features
4. **Live Tab** - Streaming capabilities
5. **Friends Tab** - Connection management
6. **Profile Tab** - Settings and customization
7. **Notifications** - Alert system
8. **Rewards/Gems** - Task completion and rewards

### Tutorial Controls

- **Next Button** - Advance to the next feature
- **Back Button** - Go to previous step
- **Skip Button** - Exit the tutorial
- **? Button** - Floating help button to restart tutorial anytime

### Customization

Edit `components/AppTutorial.tsx` to customize the tour:

```typescript
const steps: Step[] = [
  {
    target: '[data-tour="discover-tab"]',  // CSS selector
    content: 'Your custom explanation here',
    placement: 'top',  // Tooltip position
  },
  // Add or modify steps...
];
```

**Tutorial Storage:**
- Key: `connecttrue_tutorial_completed`
- Clear localStorage to reset and replay the tutorial

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.2.0 | UI Framework |
| TypeScript | 5.8.2 | Type Safety |
| Vite | 6.2.0 | Build Tool |
| React Joyride | 2.9.3 | Interactive Tutorial |
| Google Gemini AI | 1.25.0 | Compatibility Analysis |
| Lucide React | 0.546.0 | Icon Library |
| Tailwind CSS | - | Styling |

---

## 📁 Project Structure

```
connecttrue/
├── components/
│   ├── AppTutorial.tsx          # ✨ NEW! Interactive tour component
│   ├── Header.tsx               # Top navigation with notifications
│   ├── Footer.tsx               # Bottom tab navigation
│   ├── DiscoverView.tsx         # Profile browsing
│   ├── ConversationsView.tsx    # Message list
│   ├── ChatView.tsx             # Individual chat
│   ├── ProfileView.tsx          # User profile
│   ├── LiveView.tsx             # Live streaming
│   ├── FriendsView.tsx          # Connections management
│   ├── RewardsView.tsx          # Gems and tasks
│   └── [modals & settings...]
├── services/
│   └── geminiService.ts         # AI integration for compatibility
├── App.tsx                      # Main app with routing
├── types.ts                     # TypeScript interfaces
├── constants.ts                 # Mock data
├── test-constants.ts            # Test data
├── package.json
└── vite.config.ts
```

---

## 🎨 Design Highlights

- **Modern Dark Theme** - Sleek UI with cyan/purple gradient accents
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Smooth Animations** - Fade-ins, scale effects, and transitions
- **Glassmorphism** - Backdrop blur and transparency effects
- **Custom SVG Icons** - Hand-crafted, performant icons
- **Accessibility** - ARIA labels and keyboard navigation

---

## 💡 Key Implementation Details

### 1. AI-Powered Compatibility Insights
```typescript
// services/geminiService.ts
export const generateCompatibilityReport = async (
  user1: User, 
  user2: User
): Promise<string> => {
  // Analyzes user profiles using Google Gemini
  // Returns personalized compatibility insights
};
```

### 2. State Management
```typescript
// Centralized state in App.tsx
const [activeTab, setActiveTab] = useState('Discover');
const [conversations, setConversations] = useState(data.CONVERSATIONS);
const [notifications, setNotifications] = useState(data.NOTIFICATIONS);
// ... and more
```

### 3. Tutorial Integration
```typescript
// components/AppTutorial.tsx
<Joyride
  steps={steps}
  run={run}
  continuous
  showProgress
  showSkipButton
  callback={handleJoyrideCallback}
/>
```

### 4. Mock Data System
All features work with realistic mock data - no backend required! Perfect for portfolio demos.

---

## 🎯 Portfolio Use Case

This project demonstrates:

✅ **Advanced React Patterns** - Hooks, state management, component composition  
✅ **TypeScript Proficiency** - Strong typing, interfaces, type safety  
✅ **Third-Party Integration** - Google Gemini AI, React Joyride  
✅ **User Experience Design** - Onboarding, interactive tutorials  
✅ **Responsive Development** - Mobile-first, adaptive layouts  
✅ **Modern Build Tools** - Vite, ESM, HMR  
✅ **Code Organization** - Clean architecture, separation of concerns  

### Demo-Ready Features

- **No Authentication** - Skip sign-up friction for demos
- **Auto-Playing Tutorial** - Automatically guides visitors
- **Mock Data** - Fully functional without backend
- **Instant Deploy** - Static build ready for Vercel, Netlify, etc.

---

## 🚢 Deployment Options

### Vercel (Recommended)
```bash
npm run build
# Upload dist/ folder or connect GitHub repo
```

### Netlify
```bash
npm run build
# Drag and drop dist/ folder to Netlify
```

### GitHub Pages
```bash
# Update vite.config.ts:
export default defineConfig({
  base: '/your-repo-name/',
  // ...
});

npm run build
# Deploy dist/ to gh-pages branch
```

---

## 🔧 Configuration

### Environment Variables

Create `.env.local` in the root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from: https://ai.google.dev/

### Tutorial Customization

**Disable auto-start:**
```typescript
// components/AppTutorial.tsx
useEffect(() => {
  // Comment out or remove this to disable auto-start
  // const hasSeenTutorial = localStorage.getItem('connecttrue_tutorial_completed');
  // if (!hasSeenTutorial) {
  //   setTimeout(() => setRun(true), 800);
  // }
}, []);
```

**Modify tour steps:**
Add, remove, or edit steps in the `steps` array in `AppTutorial.tsx`

**Change tutorial styles:**
Customize the `styles` prop in the Joyride component

---

## 📊 Performance Optimizations

- ⚡ **Vite HMR** - Lightning-fast hot module replacement
- 🎯 **Component Lazy Loading** - Reduced initial bundle size
- 🗜️ **Tree Shaking** - Unused code elimination
- 📦 **Code Splitting** - Optimized chunk loading
- 🖼️ **Optimized Images** - Efficient asset loading

---

## 🔐 Features Overview

### User Features
- Profile creation and editing
- Image upload (mock)
- Bio and interests
- Age, gender, location

### Social Features
- Friend requests
- Real-time messaging
- Group chats
- Block/Report users
- Online status indicators

### Discovery
- Profile browsing
- AI compatibility analysis
- Detailed profile views
- Like/Pass actions

### Gamification
- Daily login rewards
- Task completion
- Gem currency
- Level system

### Live Streaming
- View live streams
- Stream creation (mock)
- Viewer count
- Interactive features

---

## 📝 Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

---

## 🤝 Contributing

This is a portfolio project, but feedback and suggestions are welcome!

---

## 📄 License

MIT License - Free to use for your portfolio or learning purposes.

---

## 👨‍💻 Author

**Your Name Here**  
Portfolio Project - ConnectTrue Dating App

Connect with me:
- Portfolio: [your-portfolio.com]
- LinkedIn: [Your LinkedIn]
- GitHub: [@yourusername]

---

## 🙏 Acknowledgments

- React team for the incredible framework
- Google for Gemini AI capabilities
- React Joyride for the amazing tutorial library
- Lucide for beautiful open-source icons
- The open-source community

---

## 📞 Questions?

Feel free to reach out if you have questions about this project!

**⭐ If this helped you, please star the repo!**

---

**View in AI Studio:** https://ai.studio/apps/drive/1m5N381YRoeXdPJ0Mm1pTmelGqzNCBFAP
