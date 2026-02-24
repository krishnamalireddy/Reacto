# Reacto – Project Structure

## Folder Overview

```
/src
  /components     → Reusable UI components (XPBar, QuizEngine, CodeBlock, etc.)
  /screens        → Full-screen views (Home, Quiz, Profile, etc.)
  /navigation     → React Navigation setup (stacks, tabs, typed params)
  /context        → Global state (GameContext, AuthContext)
  /services       → Firebase, AsyncStorage, external APIs
  /data           → Static data (questions, worlds, ranks)
  /hooks          → Custom hooks (useGameState, useDailyChallenge)
  /utils          → Helpers (XP calc, rank logic, constants)
  /types          → TypeScript interfaces
App.tsx           → Root component
```

### `/components`
Reusable UI building blocks. XP bar, rank badge, streak counter, quiz engine, code block with syntax highlighting, buttons, cards.

### `/screens`
Full-screen views. Auth (Login, Register), main tabs (Home, WorldMap, Leaderboard, Profile), game flow (Quiz, Result), onboarding (Splash, mode selection).

### `/navigation`
React Navigation configuration. Auth stack, main tab navigator, root stack for modal/overlay screens (Quiz, Result). Typed navigation params for type safety.

### `/context`
React Context for global state. GameContext holds XP, rank, streak, power-ups, unlocked worlds. AuthContext holds user and auth state.

### `/services`
External integrations. FirebaseService for auth and Firestore. StorageService for AsyncStorage (offline cache, preferences). Structured for future payment/ad services.

### `/data`
Static content. Question bank (50 JS + 40 React), world/level definitions, rank thresholds. Can be moved to Firestore later.

### `/hooks`
Custom hooks for shared logic. useGameState, useAuth, useDailyChallenge, useStreak, useQuestions (with local caching).

### `/utils`
Pure helper functions. XP calculation, rank logic, date helpers for streaks and daily challenges, theme constants.
