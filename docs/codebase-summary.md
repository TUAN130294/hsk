# HSK3 Master - Codebase Summary

## Overview

**Codebase Size**: ~5,200 LOC across 26 source files
**Stack**: React 19 + TypeScript 5.7 + Vite 6 + Zustand 5
**Architecture**: Component-based with Zustand state management + localStorage persistence
**Entry Point**: `src/main.tsx` → `App.tsx` → multi-view router via `Navigation.tsx`

---

## Directory Structure

```
hsk3-app/
├── src/
│   ├── components/          # 15 React components (~2,500 LOC)
│   ├── hooks/              # Custom React hooks (~120 LOC)
│   ├── store/              # Zustand store (~700 LOC)
│   ├── data/               # Vocabulary databases (~3,100 LOC)
│   ├── types/              # TypeScript interfaces (~170 LOC)
│   ├── App.tsx             # Main component (78 LOC)
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles + animations
├── docs/                   # Documentation
├── public/                 # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite build config
└── index.html              # HTML entry point
```

---

## Core Modules

### State Management (`src/store/useAppStore.ts`)

**Zustand store** managing 11 feature domains:

| Domain | Responsibility | Key Methods |
|--------|-----------------|------------|
| Navigation | Current view state | `setCurrentView()` |
| Vocabulary | Word database + filtering | `getFilteredByHskLevel()`, `setSelectedHskLevels()` |
| Learning Session | Flashcard state | `setCurrentCardIndex()`, `setIsFlipped()` |
| Card Progress | SRS tracking | `updateCardProgress()`, `getCardsForReview()` |
| Stats | User metrics | `addXP()`, totals, accuracy |
| Daily Goals | Target tracking | `setDailyGoal()`, `getDailyProgress()` |
| Study History | Activity log | `getStudyStreak()`, `getStudyCalendar()` |
| Achievements | Badge system | `checkAchievements()` |
| Search | Query state | `setSearchQuery()`, `filteredVocabulary()` |
| Streak | Consecutive days | `checkAndUpdateStreak()` |
| Settings | User preferences | `updateSettings()` |

**Persistence**: localStorage v3 migration system
**Performance**: Selective persistence (doesn't save all state)

### SRS Algorithm (`src/store/useAppStore.ts:calculateSRS`)

```
Input: CardProgress, DifficultyRating (1-5)

Logic:
  Rating < 3:
    - Reset: interval=1, repetitions=0
    - Increment incorrect count

  Rating >= 3:
    - First repeat: interval = 1
    - Second repeat: interval = 3
    - After: interval = interval * easeFactor (rounded)
    - Increment repetitions + correct count

Ease Factor:
  - Adjust: easeFactor += 0.1 - (5-rating)*(0.08+(5-rating)*0.02)
  - Clamp: min 1.3, no max

Next Review: today + interval days

Status Progression:
  - new: repetitions == 0
  - learning: repetitions < 2
  - learned: repetitions 2-4
  - mastered: repetitions >= 5
```

---

## Component Hierarchy

```
App.tsx (78 LOC)
 ├─ Toast.tsx (notification system)
 └─ Navigation.tsx (88 LOC - view router)
     ├─ Dashboard.tsx (163 LOC)
     │   ├─ DailyGoalsCard.tsx
     │   └─ StreakCalendar.tsx (156 LOC)
     ├─ LearnSession.tsx (264 LOC)
     │   └─ Flashcard.tsx (207 LOC)
     ├─ Quiz.tsx (271 LOC)
     ├─ ListeningPractice.tsx (333 LOC)
     ├─ VocabularyList.tsx (248 LOC)
     │   └─ VocabDetailPopup.tsx (177 LOC)
     ├─ Radicals.tsx (146 LOC)
     ├─ StatsDashboard.tsx
     ├─ Achievements.tsx
     └─ Settings.tsx (197 LOC)
```

**Total Components**: 15
**Average Size**: ~160 LOC per component
**Largest**: LearnSession (264), ListeningPractice (333)

---

## Vocabulary Data (`src/data/`)

Three separate files for HSK levels:

| File | Words | Size | Content |
|------|-------|------|---------|
| `hsk1-vocabulary.ts` | ~120 words | 62.6 KB | Level 1 vocabulary |
| `hsk2-vocabulary.ts` | ~150 words | 62.5 KB | Level 2 vocabulary |
| `vocabulary.ts` | ~90 words | 30.0 KB | Level 3 vocabulary |

**Total**: ~360 words

**Word Structure**:
```typescript
{
  id, character, pinyin, meaning (VN), meaningEn,
  hskLevel, topic, strokeCount, radical,
  decomposition, mnemonic, exampleSentence,
  exampleSentencePinyin, exampleSentenceMeaning
}
```

---

## Key Features Implementation

### 1. Spaced Repetition (SRS)
- **File**: `src/store/useAppStore.ts`
- **Methods**: `calculateSRS()`, `updateCardProgress()`, `getCardsForReview()`
- **Status Tracking**: 4 states (new/learning/learned/mastered)
- **Review Scheduling**: Dynamic intervals based on accuracy

### 2. Flashcard Learning
- **File**: `src/components/Flashcard.tsx`
- **Features**:
  - Flip animation with Framer Motion
  - Text-to-speech (Web Speech API)
  - Difficulty rating (1-5 scale)
  - Radical decomposition display

### 3. Quiz System
- **File**: `src/components/Quiz.tsx`
- **Types**: Meaning, character, pinyin questions
- **Keyboard Shortcuts**: 1-4 keys for quick answering
- **Scoring**: Accuracy tracking + XP rewards

### 4. Listening Practice
- **File**: `src/components/ListeningPractice.tsx`
- **Audio**: Web Speech API for TTS
- **Interaction**: Audio playback → text input → validation
- **Stats**: Separate listening accuracy tracking

### 5. Gamification
- **XP System**: 8 reward types (newWord, review, quiz, etc.)
- **Levels**: 20 tiers with XP thresholds
- **Streaks**: Current/longest with daily updates
- **Achievements**: 16 unlockable badges
- **Daily Goals**: Customizable word/review/time targets

### 6. Progress Tracking
- **Study History**: Per-day activity log
- **Calendar**: GitHub-style activity heatmap
- **Analytics**: Words learned, reviews, accuracy, study time
- **Stats Dashboard**: Visual progress charts

### 7. UI/UX Features
- **Animations**: Framer Motion for smooth transitions
- **Glassmorphism**: CSS custom properties for glass effect
- **Responsive**: Mobile-first design with breakpoints
- **Accessibility**: Keyboard navigation, ARIA labels

---

## Styling System (`src/index.css`)

### CSS Custom Properties
```css
--primary: #3b82f6           /* Blue */
--accent: #8b5cf6            /* Purple */
--glass-light: rgba(255,255,255,0.1)
--glass-border: rgba(255,255,255,0.2)
--glass-backdrop: blur(10px) /* Glassmorphism */
```

### Breakpoints
- Desktop: 1920px+
- Tablet: 768px-1919px
- Mobile: 480px-767px
- Small: <480px

### Animations
- `fadeIn`, `fadeOut`: Opacity transitions
- `slideUp`: Y-axis entrance
- `pulse`: Scale oscillation
- `shake`: Error feedback
- `bounce`, `confetti`: Celebration effects

---

## Type System (`src/types/index.ts`)

**Key Interfaces**:
- `Vocabulary`: Word metadata
- `CardProgress`: SRS state per word
- `UserStats`: Aggregate user metrics
- `DailyGoal`: Target tracking
- `StudyDay`: Activity history entry
- `Achievement`: Badge definition
- `QuizQuestion`: Quiz data structure
- `QuizResult`: Quiz results

**Type Aliases**:
- `ViewMode`: 9 possible views (dashboard, learn, quiz, etc.)
- `QuizMode`: 5 quiz types (standard, listening, timed, hard, tone)
- `DifficultyRating`: 1-5 scale

**Constants**:
- `XP_REWARDS`: 8 reward amounts
- `LEVEL_THRESHOLDS`: 20-tier XP progression
- `ACHIEVEMENTS`: 16 badge definitions

---

## Custom Hooks (`src/hooks/`)

### useSoundEffects.ts (80 LOC)
- **Purpose**: Procedural sound generation
- **Implementation**: Web Audio API
- **Sounds**: Click, success, error effects
- **No Audio Files**: Fully generated

### useToast.ts (38 LOC)
- **Purpose**: Toast notification state
- **Integration**: Works with `Toast.tsx` component
- **Methods**: `success()`, `error()`, `info()`

---

## State Persistence

**Technology**: Zustand + localStorage middleware v3

**Persisted Fields**:
```
- cardProgress: SRS state for all words
- stats: User metrics & XP
- lastStudyDate: For streak calculation
- settings: User preferences
- selectedHskLevels: Filter selection
- dailyGoal: Target settings
- studyHistory: Activity log
- unlockedAchievements: Badge data
```

**Migration System**: Version 3 includes schema evolution support

---

## Performance Characteristics

### Bundle Size
- Total: ~365 KB (gzipped ~100 KB)
- Largest files: Vocabulary data (~62 KB each)
- Tree-shaking: Unused code removed by Vite

### Runtime Performance
- **Search**: O(n) filtering on 360 words (~1ms)
- **SRS Calc**: O(1) per card update
- **Render**: 60 FPS animations with Framer Motion

### Storage
- localStorage usage: ~200 KB (with full progress)
- Browser quota: Typically 5-50 MB available

---

## Dependencies

**Production**:
- `react` (19.0.0): UI framework
- `zustand` (5.0.2): State management
- `framer-motion` (12.3.17): Animations
- `lucide-react` (latest): Icons
- `typescript` (5.7.2): Type safety

**Dev**:
- `vite` (6.0.5): Build & dev server
- `@vitejs/plugin-react` (4.3.4): JSX support
- `eslint`: Code linting
- `typescript`: Type checking

**No Backend**: Fully client-side application

---

## Code Quality Standards

### Naming Conventions
- **Components**: PascalCase (e.g., `FlashCard.tsx`)
- **Functions**: camelCase (e.g., `calculateSRS()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `XP_REWARDS`)
- **Types**: PascalCase (e.g., `CardProgress`)
- **Files**: kebab-case for utilities, PascalCase for components

### Structure
- **Max File Size**: 200-300 LOC per component
- **Single Responsibility**: Each component has one purpose
- **Prop Drilling**: Avoided via Zustand
- **Custom Hooks**: Extracted when logic repeated

### Error Handling
- Try-catch for localStorage operations
- Fallback values for corrupted data
- User feedback via toast notifications
- No unhandled promise rejections

---

## Development Workflow

### Build & Run
```bash
npm install              # Install dependencies
npm run dev             # Development server (http://localhost:5173)
npm run build           # Production build
npm run preview         # Preview production build
npm run lint            # Run ESLint
```

### File Organization
- Feature-based structure in components
- Centralized state in `/store`
- Shared types in `/types`
- Static data in `/data`
- Custom logic in `/hooks`

---

## Future Optimization Opportunities

1. **Code Splitting**: Lazy load heavy components (Radicals, Stats)
2. **Memoization**: React.memo on frequently re-rendered lists
3. **Data Compression**: Vocabulary data could use compression
4. **Virtual Lists**: Large vocabulary list could use virtualization
5. **Service Worker**: Offline support via PWA
6. **Backend Integration**: Optional cloud sync (future)

---

## Known Limitations

- No native audio (browser TTS only)
- No multi-device sync
- Single user per browser
- No export/import features (yet)
- Limited to localStorage size limits

---

## Metrics

- **Lines of Code**: ~5,200 (excluding node_modules)
- **Components**: 15
- **Custom Hooks**: 2
- **Store Slices**: 11
- **Vocabulary Entries**: ~360
- **Achievement Types**: 16
- **XP Reward Types**: 8
- **Level Tiers**: 20
