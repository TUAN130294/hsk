# HSK3 Master - Product Overview & Requirements

## Project Vision

**HSK3 Master** is a Vietnamese-optimized mobile web app for learning Mandarin Chinese vocabulary at HSK Level 3. Designed specifically for Vietnamese learners, it leverages Sino-Vietnamese (Hán-Việt) cognates to accelerate vocabulary acquisition by 30-40%.

### Target Audience
- Vietnamese learners of Mandarin Chinese
- HSK 1-3 exam preparation candidates
- Spaced repetition method enthusiasts
- Mobile-first learners (commute/offline study)

### Key Differentiator
**Hán-Việt (Sino-Vietnamese) Focus**: Vietnamese language shares ~30-40% cognates with Mandarin. The app explicitly highlights these connections, dramatically reducing learning time.

---

## Core Functional Requirements

### 1. Vocabulary Management
- **Database**: ~360 HSK vocabulary words (Levels 1-3)
- **Metadata per word**:
  - Character (汉字)
  - Pinyin (pronunciation)
  - Meaning (Vietnamese & English)
  - Radical (部首) with decomposition
  - Stroke count
  - Hán-Việt (Sino-Vietnamese reading)
  - Mnemonic/story
  - Example sentence with context
  - Tone number (1-5)

### 2. Spaced Repetition System (SRS)
- **Algorithm**: SM-2 variant with adaptive intervals
- **Card States**: new → learning → learned → mastered
- **Review Scheduling**: Intervals adapt based on accuracy (1-5 rating scale)
- **Ease Factor**: Dynamic adjustment prevents cards getting stuck
- **Auto Status Progression**:
  - New: 0 repetitions
  - Learning: 1-2 repetitions
  - Learned: 2-5 repetitions
  - Mastered: 5+ repetitions

### 3. Learning Modes

| Mode | Purpose | Interaction |
|------|---------|-------------|
| Dashboard | Overview, quick actions, stats | View-only |
| Learn Session | Flashcard-based learning | Flip card, rate difficulty (1-5) |
| Review | SRS-scheduled reviews | Same as Learn |
| Quiz | Multiple-choice assessment | 3 types: meaning/character/pinyin |
| Listening Practice | Audio dictation exercises | Audio playback + text input |
| Vocabulary List | Browse/search all words | Search, filter by HSK level, view details |
| Radicals | Reference Chinese radicals | View examples, stroke orders |
| Settings | User preferences | Adjust targets, audio settings |

### 4. Gamification System

| Component | Details |
|-----------|---------|
| XP Rewards | newWord(10), review(5), correctAnswer(3), perfectQuiz(50), dailyGoal(25), streakDay(15), streakWeek(100), streakMonth(500) |
| Levels | 20 tiers (1-20), unlocked at XP thresholds |
| Streaks | Current/longest day streak with freeze option (1/week) |
| Achievements | 16 badges: streaks, word milestones, review counts, XP targets, level tiers, listening sessions |
| Daily Goals | Customizable targets: new words, reviews, study minutes |
| Study Calendar | GitHub-style heatmap showing activity history |

### 5. User Profile & Progress Tracking

**Tracked Metrics**:
- Total words learned (by HSK level)
- Total reviews completed
- Current/longest streak
- Study time (minutes)
- Quiz accuracy (%)
- Today's new words & reviews
- Achievement unlock dates
- Study history (per day)
- Listening session count & accuracy

---

## Non-Functional Requirements

### Performance
- **Load Time**: < 2s initial load, < 500ms page transitions
- **Responsiveness**: Smooth 60 FPS animations
- **Bundle Size**: < 500 KB gzipped

### Storage & Persistence
- **Local Storage**: All progress persisted to localStorage (version 3 migration)
- **Data Capacity**: Can store 360+ vocab entries with full progress tracking
- **Offline**: Full offline support (no API dependencies)

### Compatibility
- **Browsers**: Chrome, Firefox, Safari, Edge (last 2 versions)
- **Mobile**: iOS Safari, Chrome Android (responsive design)
- **Screen Sizes**: Desktop (1920x1080+), tablet (768px+), phone (480px+)

### UI/UX Standards
- **Theme**: Dark glassmorphism design
- **Accessibility**: WCAG AA compliant, keyboard navigation
- **Animations**: Framer Motion (smooth, not distracting)
- **Mobile-First**: Design optimized for 375px width

---

## Technical Architecture

### Tech Stack
- **Frontend**: React 19.0.0 + TypeScript 5.7.2
- **Build**: Vite 6.0.5 (HMR + tree-shaking)
- **State**: Zustand 5.0.2 (localStorage persistence v3)
- **UI**: Custom CSS + Lucide icons + Framer Motion
- **Audio**: Web Speech API (TTS), Web Audio API (procedural sounds)

### Data Layer
- **Vocabulary Source**: Static TypeScript objects (`src/data/`)
- **State Management**: Zustand store with localStorage middleware
- **Migrations**: Version system for schema changes

### Component Architecture
**15+ React components** organized by feature:
- **Core**: App, Navigation, Toast
- **Learning**: Flashcard, LearnSession, Quiz, ListeningPractice
- **Reference**: VocabularyList, Radicals, VocabDetailPopup
- **Gamification**: Dashboard, StreakCalendar, Achievements, StatsDashboard, DailyGoalsCard
- **Utilities**: Settings, Toasts

---

## Data Model

### Vocabulary
```typescript
interface Vocabulary {
  id: number
  character: string           // 学
  pinyin: string             // xué
  meaning: string            // học tập
  meaningEn: string          // to study
  hskLevel: 1 | 2 | 3
  topic: string              // 学习、交通、生活
  strokeCount: number
  radical: Radical
  decomposition: string      // 字根分解
  mnemonic: string
  exampleSentence: string    // 我学中文
  hanViet?: string           // Hán-Việt: HỌC
  toneNumber?: 1|2|3|4|5
}
```

### CardProgress (SRS State)
```typescript
interface CardProgress {
  vocabId: number
  interval: number           // Days until review
  easeFactor: number         // 1.3-2.5 range
  repetitions: number        // Count of correct reviews
  nextReviewDate: string
  lastReviewedDate: string
  correctCount: number
  incorrectCount: number
  status: 'new' | 'learning' | 'learned' | 'mastered'
}
```

### UserStats
```typescript
interface UserStats {
  totalWordsLearned: number
  totalReviews: number
  currentStreak: number
  longestStreak: number
  todayNewWords: number
  todayReviews: number
  accuracy: number           // %
  studyTimeMinutes: number
  totalXP: number
  level: number              // 1-20
  listeningSessions: number
  listeningAccuracy: number  // %
}
```

---

## Success Metrics

### Learning Outcomes
- Users learn 150+ HSK 1-3 vocabulary in 30 days
- Quiz accuracy improves from 60% → 85%+ over 2 months
- Listening accuracy follows similar trajectory

### Engagement
- Daily active users maintain 5+ day streaks
- 60%+ of users complete daily goals
- 70%+ retention after 2 weeks

### Quality
- Zero data loss on browser crash
- <100ms search performance on 360 words
- Smooth animations (60 FPS) on mid-range devices

---

## Roadmap

### Phase 1: Foundation (Complete)
- ✅ Core SRS engine with SM-2
- ✅ Vocabulary database (360 words)
- ✅ Flashcard & Quiz modes
- ✅ Basic streak tracking
- ✅ localStorage persistence

### Phase 2: Gamification (In Progress)
- ✅ XP & level system (20 tiers)
- ✅ Achievement badges (16 types)
- ✅ Daily goals & calendar
- ✅ Stats dashboard
- ✅ Listening practice mode

### Phase 3: Vietnamese Optimization (Planned)
- Tone discrimination drills
- Grammar comparison notes
- Enhanced Hán-Việt highlighting
- Sentence practice mode
- Writing practice with stroke order

### Phase 4: Advanced (Future)
- Native speaker audio
- Cloud sync & backup
- Offline mode optimization
- Social leaderboards
- Anki deck export

---

## Acceptance Criteria

### MVP Complete When:
1. App loads under 2 seconds
2. All 360 vocabulary entries display correctly
3. SRS intervals calculated accurately
4. Streaks persist across sessions
5. 16 achievements unlock as specified
6. Quiz modes work without errors
7. Listening practice generates audio
8. Calendar shows activity history

### Code Quality:
- 0 TypeScript errors in production build
- ESLint passes with no warnings
- Components <200 LOC for maintainability
- >80% test coverage for core logic

---

## Design Tokens

### Colors
- **Primary**: #3b82f6 (blue)
- **Accent**: #8b5cf6 (purple)
- **Background**: #0f172a (dark slate)
- **Glass**: rgba(255,255,255,0.1) with backdrop blur

### Typography
- **Headers**: 24px (h1), 20px (h2), 16px (h3)
- **Body**: 14px, 16px
- **Mono**: 12px (code)

### Spacing
- **Grid**: 8px base unit
- **Gaps**: 8px (tight), 16px (normal), 24px (loose)
- **Padding**: 12px (compact), 16px (normal), 20px (spacious)

---

## Known Limitations & Future Improvements

### Current Limitations
- No native audio (uses browser TTS)
- No cloud sync
- Single-device progress only
- No social features

### Planned Improvements
- High-quality native speaker audio
- Cloud backup with optional sync
- Tone discrimination training
- Community leaderboards
- Anki integration

---

## Contact & Support

Project maintained at: `./hsk3-app`
Documentation: `./docs/`
Issue tracking: Feature requests in `./docs/feature-improvement-plan.md`
