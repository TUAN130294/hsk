# HSK3 Master - System Architecture

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │            React 19 Components (src/components/)     │   │
│  │                                                      │   │
│  │  Dashboard  LearnSession  Quiz  Radicals  Settings   │   │
│  │  ────────   ────────────  ────  ────────  ────────   │   │
│  │  (163 LOC)  (264 LOC)   (271)  (146)    (197)       │   │
│  └────────────────────────┬─────────────────────────────┘   │
│                           │ reads/updates                     │
│  ┌──────────────────────┌─┴────────────────────────┐─────┐  │
│  │                      │  Zustand Store           │     │  │
│  │                      │  (src/store/)            │     │  │
│  │  ┌──────────────────┼─────────────────────┐   │     │  │
│  │  │ State Slices:    │                     │   │     │  │
│  │  │ - Vocabulary     │ localStorage        │   │     │  │
│  │  │ - CardProgress   │ (v3 persistence)    │   │     │  │
│  │  │ - UserStats      │                     │   │     │  │
│  │  │ - DailyGoals     │ Middleware:         │   │     │  │
│  │  │ - StudyHistory   │ - Migration v3      │   │     │  │
│  │  │ - Achievements   │ - Compress logic    │   │     │  │
│  │  │ - Settings       │                     │   │     │  │
│  │  └──────────────────┴─────────────────────┘   │     │  │
│  └──────────────────────────────────────────────┬─┘     │  │
│                                                  │        │  │
│  ┌─────────────────────────────────────────────┴──┐    │  │
│  │           Static Data (src/data/)              │    │  │
│  │  ┌───────────────────────────────────────┐    │    │  │
│  │  │ hsk1-vocabulary.ts (~120 words)       │    │    │  │
│  │  │ hsk2-vocabulary.ts (~150 words)       │    │    │  │
│  │  │ vocabulary.ts (~90 words HSK3)        │    │    │  │
│  │  │                                       │    │    │  │
│  │  │ Imported into store on init           │    │    │  │
│  │  └───────────────────────────────────────┘    │    │  │
│  └──────────────────────────────────────────────┘    │  │
│                                                       │  │
│  ┌─────────────────────────────────────────────┐    │  │
│  │        Web APIs (Native Browser)            │    │  │
│  │ ┌─────────────────────────────────────────┐ │    │  │
│  │ │ Web Speech API (TTS/dictation)          │ │    │  │
│  │ │ Web Audio API (procedural sounds)       │ │    │  │
│  │ │ localStorage API (persistent state)     │ │    │  │
│  │ │ requestAnimationFrame (60 FPS)          │ │    │  │
│  │ └─────────────────────────────────────────┘ │    │  │
│  └──────────────────────────────────────────────┘    │  │
│                                                       │  │
│  ┌─────────────────────────────────────────────┐    │  │
│  │       Styling & Animations                  │    │  │
│  │ ┌─────────────────────────────────────────┐ │    │  │
│  │ │ Vite + TypeScript compiled to CSS       │ │    │  │
│  │ │ Framer Motion (animation library)       │ │    │  │
│  │ │ CSS Custom Properties (design tokens)   │ │    │  │
│  │ │ CSS Grid/Flexbox (layout)               │ │    │  │
│  │ └─────────────────────────────────────────┘ │    │  │
│  └──────────────────────────────────────────────┘    │  │
└────────────────────────────────────────────────────────┘
```

---

## Data Flow Architecture

### User Interaction Flow

```
1. USER INTERACTION
   └─ Click button / Complete flashcard

2. EVENT HANDLER
   └─ Component event handler triggered
   └─ e.g., handleRate(difficulty: 1-5)

3. STORE UPDATE
   └─ Zustand action called
   └─ updateCardProgress(vocabId, rating)

4. STATE MUTATION
   └─ Zustand calculates new state
   └─ calculateSRS() determines intervals
   └─ Updates CardProgress, Stats, History

5. PERSISTENCE
   └─ localStorage middleware auto-saves
   └─ Only persisted fields written

6. COMPONENT RE-RENDER
   └─ Components subscribed to state update
   └─ React re-renders affected components

7. UI UPDATE
   └─ Visual feedback (toast, animation)
   └─ Shows new XP, streak, progress
```

### Vocabulary Learning Progression

```
NEW WORD (Status: 'new')
    │
    ├─ Display in Learn Session
    ├─ User rates 1-5
    │
    ├─ Rating < 3 → Incorrect
    │   └─ interval = 1 day
    │   └─ repetitions = 0
    │   └─ Status stays 'new'
    │   └─ Show again tomorrow
    │
    └─ Rating >= 3 → Correct
        └─ repetitions = 1
        └─ interval = 1 (first interval)
        └─ Status = 'learning'
        └─ easeFactor adjusted
        │
        SECOND REVIEW (1 day later)
        │
        ├─ User rates again
        │
        ├─ Rating < 3 → Back to 'new'
        │   └─ Reset: interval=1, repetitions=0
        │
        └─ Rating >= 3 → Progressing
            └─ repetitions = 2
            └─ interval = 3 days
            └─ Status = 'learned'
            │
            THIRD REVIEW (3 days later)
            │
            ├─ Rating < 3 → Back to 'new'
            │
            └─ Rating >= 3 → Continuing
                └─ repetitions = 3
                └─ interval = interval * easeFactor
                │
                ...after 5 successful reviews...
                │
                └─ repetitions >= 5
                └─ Status = 'mastered'
                └─ Reviews become less frequent
```

---

## Component Architecture

### Component Dependency Tree

```
App.tsx (Root)
│
├─ Toast.tsx (Global notifications)
│
└─ Navigation.tsx (View Router)
    │
    ├─ Dashboard.tsx (Stats overview)
    │   ├─ DailyGoalsCard.tsx
    │   ├─ StreakCalendar.tsx
    │   └─ StatsDashboard.tsx (Charts)
    │
    ├─ LearnSession.tsx (Learning mode)
    │   └─ Flashcard.tsx
    │       └─ VocabDetailPopup.tsx (Detail modal)
    │
    ├─ Quiz.tsx (Multiple choice)
    │   └─ Toast notifications
    │
    ├─ ListeningPractice.tsx (Audio practice)
    │   └─ Web Speech API integration
    │
    ├─ VocabularyList.tsx (Browse all)
    │   └─ VocabDetailPopup.tsx (Detail modal)
    │
    ├─ Radicals.tsx (Reference)
    │   └─ Radical examples + stroke order
    │
    ├─ Achievements.tsx (Badge display)
    │   └─ Unlocked achievements list
    │
    └─ Settings.tsx (Preferences)
        └─ Goal customization
        └─ Audio preferences
        └─ Reset options
```

### Component Responsibility Matrix

| Component | Responsibility | State Source | User Actions |
|-----------|-----------------|-------------|--------------|
| Dashboard | Show stats, quick actions | Zustand | View stats, click actions |
| LearnSession | Flashcard learning loop | Zustand | Rate cards 1-5 |
| Quiz | Multiple-choice quizzes | Zustand | Select answer, submit |
| ListeningPractice | Audio-based practice | Zustand | Listen, type, validate |
| VocabularyList | Browse all words | Zustand | Search, filter, view detail |
| Radicals | Reference radicals | Static | View examples |
| StreakCalendar | Show activity history | Zustand | View calendar |
| Achievements | Show badges | Zustand | View unlocked badges |
| Settings | Configure preferences | Zustand | Change settings, reset |

---

## State Management Architecture

### Zustand Store Structure

```typescript
interface AppState {
  // 1. NAVIGATION
  currentView: ViewMode
  setCurrentView(view: ViewMode): void

  // 2. VOCABULARY DATA
  vocabulary: Vocabulary[]              // 360 words loaded on init
  selectedHskLevels: number[]          // Filter state
  setSelectedHskLevels(levels: number[]): void
  getFilteredByHskLevel(): Vocabulary[]

  // 3. LEARNING SESSION STATE
  sessionCards: Vocabulary[]            // Cards in current session
  currentCardIndex: number              // Position in session
  isFlipped: boolean                    // Card flip state
  setCurrentCardIndex(index: number): void
  setSessionCards(cards: Vocabulary[]): void
  setIsFlipped(flipped: boolean): void

  // 4. SRS PROGRESS (Core learning data)
  cardProgress: Record<number, CardProgress>
  updateCardProgress(vocabId: number, rating: DifficultyRating): void
  getCardsForReview(): Vocabulary[]
  getNewCards(limit: number): Vocabulary[]
  getWeakCards(): Vocabulary[]

  // 5. USER STATISTICS
  stats: UserStats                      // Aggregated metrics
  addXP(amount: number, reason: string): void

  // 6. DAILY GOALS
  dailyGoal: DailyGoal                  // Word/review/time targets
  setDailyGoal(goal: Partial<DailyGoal>): void
  getDailyProgress(): { newWords: number; reviews: number; goalsMet: boolean }

  // 7. STUDY HISTORY
  studyHistory: StudyDay[]
  getStudyStreak(): number
  getStudyCalendar(days: number): StudyDay[]

  // 8. ACHIEVEMENTS
  unlockedAchievements: string[]
  checkAchievements(): string[]

  // 9. SEARCH
  searchQuery: string
  setSearchQuery(query: string): void
  filteredVocabulary(): Vocabulary[]

  // 10. STREAKS
  lastStudyDate: string | null
  checkAndUpdateStreak(): void

  // 11. SETTINGS
  settings: UserSettings
  updateSettings(settings: Partial<UserSettings>): void

  // UTILITY
  resetProgress(): void
}
```

### State Persistence (localStorage)

```
localStorage key: 'hsk3-storage'

Structure:
{
  version: 3,                    // Migration version
  state: {
    cardProgress: {...},         // SRS state for all words
    stats: {...},                // User metrics
    lastStudyDate: "2025-01-16",
    settings: {...},             // User preferences
    selectedHskLevels: [1,2,3],
    dailyGoal: {...},
    studyHistory: [...],
    unlockedAchievements: [...]
  }
}

Excluded from persistence:
- currentView (UI state, not data)
- sessionCards (ephemeral)
- isFlipped (UI state)
- searchQuery (ephemeral)
```

---

## Algorithm Architecture

### Spaced Repetition (SM-2 Variant)

```
Input:
  card: CardProgress
  rating: 1-5 (1=forgot, 5=knew instantly)

Output:
  Updated CardProgress with new interval & ease factor

Algorithm:

IF rating < 3 (forgot):
  │
  ├─ repetitions = 0
  ├─ interval = 1 (review tomorrow)
  └─ incorrectCount++
  │
ELSE (rating >= 3, correct):
  │
  ├─ IF repetitions == 0:
  │    └─ interval = 1 (first correct)
  ├─ ELSE IF repetitions == 1:
  │    └─ interval = 3 (second correct)
  ├─ ELSE:
  │    └─ interval = interval * easeFactor
  │
  ├─ repetitions++
  └─ correctCount++

ADJUST EASE FACTOR:
  │
  ├─ Base formula (SM-2 algorithm):
  │  easeFactor += 0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02)
  │
  └─ Clamp to minimum:
     easeFactor = max(1.3, easeFactor)
     (Never drops below 1.3)

DETERMINE STATUS:
  │
  ├─ IF repetitions >= 5:
  │    └─ status = 'mastered'
  ├─ ELSE IF repetitions >= 2:
  │    └─ status = 'learned'
  ├─ ELSE IF repetitions == 1:
  │    └─ status = 'learning'
  └─ ELSE:
     └─ status = 'new'

CALCULATE NEXT REVIEW:
  │
  └─ nextReviewDate = today + interval days
```

### XP Reward System

```
Action → XP Award

newWord (first review):     10 XP
review (any review):         5 XP
correctAnswer (quiz):        3 XP
perfectQuiz (100% score):   50 XP
dailyGoalComplete:          25 XP
streakDay (1+ days):        15 XP
streakWeek (7 days):       100 XP
streakMonth (30 days):     500 XP

Level Progression:
Level 1:  0 XP
Level 2:  100 XP
Level 3:  250 XP
...
Level 20: 33,000 XP

Current Level = first threshold <= currentXP
```

### Achievement Unlock Logic

```
On action completion, check all achievements:

Achievement Type | Condition | Status
─────────────────┼───────────┼───────────────
streak_7         | currentStreak >= 7 | unlock
streak_30        | currentStreak >= 30 | unlock
streak_100       | currentStreak >= 100 | unlock
words_50         | totalWordsLearned >= 50 | unlock
words_150        | totalWordsLearned >= 150 | unlock
words_300        | totalWordsLearned >= 300 | unlock
words_360        | totalWordsLearned >= 360 | unlock
reviews_100      | totalReviews >= 100 | unlock
reviews_500      | totalReviews >= 500 | unlock
reviews_1000     | totalReviews >= 1000 | unlock
xp_1000          | totalXP >= 1000 | unlock
xp_5000          | totalXP >= 5000 | unlock
level_5          | level >= 5 | unlock
level_10         | level >= 10 | unlock
listening_50     | listeningSessions >= 50 | unlock
```

---

## Data Flow: Complete Example

### Scenario: User Completes a Flashcard

```
1. USER ACTION
   └─ User rates flashcard as 4/5 (correct)

2. EVENT FIRED
   └─ Flashcard.tsx → onRate(4) called
   └─ LearnSession.tsx → handleRate(4)

3. STORE ACTION
   └─ useAppStore.getState().updateCardProgress(vocabId=42, rating=4)

4. SRS CALCULATION (calculateSRS)
   └─ Current: { interval: 1, easeFactor: 2.5, repetitions: 1, ... }
   └─ Rating: 4
   │
   └─ Rating >= 3, so:
     ├─ repetitions: 1 → 2
     ├─ interval: 1 * 2.5 = 2.5 → 3 (rounded)
     ├─ easeFactor: 2.5 + 0.1 - (5-4)*(0.08+(5-4)*0.02)
     │             = 2.5 + 0.1 - 0.1 = 2.5
     ├─ status: 'learning' → 'learned'
     ├─ nextReviewDate: today + 3 days
     └─ correctCount++

5. STATE UPDATE
   └─ cardProgress[42] = { interval: 3, easeFactor: 2.5, status: 'learned', ... }

6. STATS UPDATE
   └─ stats.totalReviews++
   └─ stats.todayReviews++
   └─ stats.accuracy = (correctCount / (correctCount + incorrectCount)) * 100
   └─ stats.totalXP += 5 (review reward)
   └─ stats.level = calculateLevel(stats.totalXP) = 2 (if crossed threshold)

7. ACHIEVEMENTS CHECK
   └─ checkAchievements()
   └─ Did streak reach 7? No
   └─ Did reviews reach 100? No
   └─ Did XP reach 1000? No
   └─ (No new achievements)

8. DAILY PROGRESS CHECK
   └─ getDailyProgress()
   └─ newWords: 0 (only reviewing)
   └─ reviews: 1 (completed)
   └─ If daily goal is 30 reviews, progress = 1/30

9. PERSISTENCE
   └─ localStorage middleware saves:
     ├─ cardProgress[42]
     ├─ stats
     ├─ todayReviews
     └─ timestamp

10. RE-RENDER
    └─ Components subscribed to updateCardProgress:
      ├─ LearnSession → shows next card
      ├─ Dashboard → updates stats display
      └─ StreakCalendar → updates today's count

11. USER FEEDBACK
    └─ Toast: "Great! +5 XP"
    └─ Animation: Card transitions to next
    └─ Sound: Procedural success sound
```

---

## Performance Architecture

### Optimization Strategies

| Layer | Optimization | Technique | Benefit |
|-------|--------------|-----------|---------|
| **Bundle** | Tree-shaking | Vite + ES modules | Only used code included |
| **Components** | Memoization | React.memo on lists | Prevent re-renders |
| **State** | Selective subscription | Zustand hooks | Only subscribe to needed state |
| **Data** | Filtering O(n) | Native JS filter | Linear search is acceptable |
| **Search** | Debouncing | 300ms delay | Reduce filter recalculations |
| **Animation** | GPU acceleration | CSS transforms | Smooth 60 FPS |
| **Rendering** | Virtual lists | (Future optimization) | Handle 1000+ items |
| **Storage** | localStorage | Client-side only | No server latency |

### Performance Targets

```
Initial Load:     < 2 seconds
Page Transition:  < 500ms
Search Filter:    < 100ms (360 words)
Flashcard Flip:   Smooth 60 FPS
Local Persistence: < 50ms (save)
```

---

## Error Recovery Architecture

### Error Handling Layers

```
Layer 1: USER INPUT VALIDATION
  └─ Validate difficulty rating 1-5
  └─ Validate vocabulary ID exists
  └─ Validate search query format
  └─ → Prevent invalid state mutations

Layer 2: STATE PERSISTENCE
  └─ Try to parse localStorage
  └─ Catch JSON.parse errors
  └─ → Fall back to default state
  └─ → App still functional

Layer 3: COMPONENT ERROR BOUNDARY
  └─ Catch render errors in React components
  └─ (Could implement Error Boundary component)
  └─ → Show error fallback UI
  └─ → Don't crash entire app

Layer 4: USER FEEDBACK
  └─ Toast notifications
  └─ Show error message to user
  └─ Suggest recovery action
```

### Fallback Strategies

```
Scenario: localStorage corrupted

1. User opens app
2. localStorage.getItem('hsk3-storage') returns corrupted JSON
3. JSON.parse() throws error
4. Catch block:
   ├─ Log error to console
   ├─ Clear corrupted localStorage
   └─ Initialize with defaultState
5. App loads with fresh state
6. Toast: "Progress reset due to data error"
7. User can continue using app normally
```

---

## Scaling Considerations

### Current Limits

```
Vocabulary Size: 360 words
  └─ In localStorage: ~50-100 KB with full progress
  └─ Browser quota: 5-50 MB typical
  └─ Scaling: Can handle 10,000+ easily

Component Count: 15 components
  └─ Bundle size: ~365 KB
  └─ Load time: < 2s typical
  └─ Scaling: Can add 20+ more before issues

User Data: Single browser instance
  └─ No cloud sync yet
  └─ No multi-device support
  └─ Scaling: Consider backend for v2
```

### Future Architecture Upgrades

| Feature | Current | Upgrade Path |
|---------|---------|--------------|
| Backend | None | Add Node.js/Express API |
| Database | localStorage | Add PostgreSQL |
| Sync | None | Add cloud sync middleware |
| Auth | None | Add username/password |
| Offline | Full offline | PWA + Service Worker |
| Audio | TTS only | Add native audio server |

---

## Development Workflow

### Build Pipeline

```
Source Code (TypeScript + JSX)
    ↓
Vite (Build tool)
    ├─ TypeScript compilation
    ├─ JSX → JavaScript
    ├─ CSS processing
    ├─ Module bundling
    └─ Tree-shaking
    ↓
Output:
    ├─ main.js (app logic)
    ├─ main.css (styles)
    └─ index.html (entry point)
    ↓
Bundled App (~365 KB total)
    ↓
Browser
    ├─ Download & cache
    ├─ Execute JavaScript
    ├─ Parse HTML
    ├─ Render React
    └─ Initialize Zustand store
    ↓
Interactive App
```

### Hot Module Replacement (HMR)

```
Dev Mode:
  1. Start: npm run dev
  2. Vite dev server listens on :5173
  3. Browser connects to HMR websocket
  4. File change detected
  5. Vite re-compiles affected modules
  6. Browser updates module in real-time
  7. Component re-renders with new code
  8. State preserved (if not modified)
```

---

## Migration & Versioning

### localStorage Version System

```
Current Version: 3

Schema Evolution:
  v1 → v2: Added streakCalendar tracking
  v2 → v3: Added achievements + dailyGoals

Migration Flow:
  1. Read stored version
  2. IF version < current:
     ├─ Run migration functions
     ├─ Transform old schema to new
     ├─ Save with new version
  3. ELSE:
     └─ Use stored data as-is

Example (v2→v3):
  Before: { cardProgress, stats, streak }
  After:  { cardProgress, stats, streak, achievements, dailyGoal, studyHistory }
```

---

## Testing Architecture

### Test Layers

```
Unit Tests:
  ├─ Store logic (calculateSRS, checkAchievements)
  ├─ Data transformations
  └─ Helper functions

Component Tests:
  ├─ Props rendering
  ├─ Event handlers
  └─ Conditional rendering

Integration Tests:
  ├─ Complete user flows
  ├─ State persistence
  └─ Navigation between views

E2E Tests (future):
  ├─ Full user journey
  ├─ Cross-browser
  └─ Mobile responsiveness
```

---

## Deployment Architecture

### Current: Static Web App

```
Vite Build → dist/ folder
    ↓
Static Files (HTML + JS + CSS)
    ↓
Deploy to:
  ├─ GitHub Pages
  ├─ Vercel
  ├─ Netlify
  └─ Any static host
    ↓
Browser fetches index.html
    ↓
React app starts
    ↓
User interacts with local storage
```

### Future: Backend Integration

```
Frontend (React app)
    ↓
API Endpoint (Node.js/Express)
    ├─ Authentication
    ├─ User management
    └─ Progress sync
    ↓
Database (PostgreSQL)
    ├─ Users
    ├─ Progress
    └─ Vocabulary (optional)
```

---

## Summary

**Architecture Principles**:
1. Client-side first (no backend required)
2. localStorage for persistence (single browser)
3. Zustand for centralized state
4. React components for UI
5. Vite for fast dev/build
6. TypeScript for type safety
7. Modular, testable design
8. Performance-conscious

**Key Strengths**:
- Fast, responsive UI
- Full offline support
- Simple deployment
- No infrastructure costs
- Privacy-first (all data local)

**Scaling Bottlenecks**:
- Multi-device sync (needs backend)
- Native audio (needs server)
- Collaboration (needs backend)
- Analytics (needs backend)
