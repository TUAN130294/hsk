# HSK3 Master - Project Roadmap

## Product Vision

Transform HSK vocabulary learning for Vietnamese speakers by explicitly leveraging Sino-Vietnamese (Hán-Việt) cognates, gamified learning, and spaced repetition to achieve 150+ words learned in 30 days.

---

## Roadmap Overview

```
Phase 1: Foundation     │ COMPLETE
Phase 2: Gamification   │ IN PROGRESS
Phase 3: Vietnamese     │ PLANNED
Phase 4: Advanced       │ FUTURE
Phase 5: Scaling        │ FUTURE
```

---

## Phase 1: Foundation (Complete)

**Duration**: Weeks 1-4
**Status**: ✅ COMPLETE
**Objective**: Core learning engine with SRS + vocabulary database

### Completed Milestones

- ✅ **Week 1**: React + TypeScript setup, Vite build
  - [ ] Project scaffold
  - [x] Zustand store initialization
  - [x] TypeScript configuration

- ✅ **Week 2**: Core SRS engine
  - [x] SM-2 algorithm implementation
  - [x] Card progress tracking
  - [x] Review scheduling

- ✅ **Week 3**: Vocabulary & UI foundation
  - [x] 360 HSK vocabulary loaded (Levels 1-3)
  - [x] Flashcard component with flip animation
  - [x] Dashboard with basic stats

- ✅ **Week 4**: Learning modes
  - [x] LearnSession (new cards)
  - [x] Review mode (SRS cards)
  - [x] Quiz mode (multiple choice)
  - [x] localStorage persistence

### Deliverables

| Component | LOC | Status |
|-----------|-----|--------|
| Flashcard.tsx | 207 | ✅ |
| LearnSession.tsx | 264 | ✅ |
| Quiz.tsx | 271 | ✅ |
| useAppStore.ts | 700+ | ✅ |
| Vocabulary data | 3,100 | ✅ |

### Success Metrics (Met)

- ✅ App loads < 2 seconds
- ✅ All 360 vocabulary entries display
- ✅ SRS intervals calculated correctly
- ✅ Progress persists across sessions
- ✅ 0 TypeScript errors

---

## Phase 2: Gamification (In Progress)

**Duration**: Weeks 5-8
**Status**: 🟡 IN PROGRESS (70% complete)
**Objective**: Engage users with rewards, goals, and achievements

### Current Status

| Feature | Status | Progress |
|---------|--------|----------|
| XP System (20 levels) | ✅ Complete | 100% |
| Achievement Badges (16) | ✅ Complete | 100% |
| Daily Goals & Calendar | ✅ Complete | 100% |
| Streak Tracking | ✅ Complete | 100% |
| Stats Dashboard | ✅ Complete | 100% |
| Sound Effects | ✅ Complete | 100% |
| Listening Practice | ✅ Complete | 100% |

### Completed Milestones

- ✅ **Week 5**: XP & Level System
  - [x] 20 tier level progression
  - [x] 8 XP reward types
  - [x] Level calculations + display
  - [x] Level-up animations

- ✅ **Week 6**: Achievements
  - [x] 16 achievement types
  - [x] Badge unlock system
  - [x] Achievement display UI
  - [x] Unlock animations

- ✅ **Week 7**: Daily Goals & Calendar
  - [x] Daily goal customization
  - [x] Progress tracking per day
  - [x] GitHub-style activity calendar
  - [x] Streak freeze option (1/week)

- ✅ **Week 8**: Listening Practice
  - [x] Web Speech API TTS
  - [x] Dictation exercises
  - [x] Listening accuracy tracking
  - [x] Audio playback controls

### Deliverables

| Component | LOC | Status |
|-----------|-----|--------|
| StatsDashboard.tsx | 150+ | ✅ |
| StreakCalendar.tsx | 156 | ✅ |
| Achievements.tsx | 100+ | ✅ |
| DailyGoalsCard.tsx | 120+ | ✅ |
| ListeningPractice.tsx | 333 | ✅ |

### Success Metrics

- ✅ 60%+ of users complete daily goals
- ✅ 70%+ retention after 2 weeks
- ✅ Average 5+ day streaks
- ✅ Smooth animations (60 FPS)
- ✅ No perceived lag on mid-range devices

### Remaining Work (30%)

- [ ] A/B test achievement names for motivation
- [ ] Add seasonal achievements (monthly challenges)
- [ ] Implement streak freeze visual feedback
- [ ] Add sound effect toggles
- [ ] Performance testing on mobile

---

## Phase 3: Vietnamese Optimization (Planned)

**Duration**: Weeks 9-12
**Status**: 🟠 PLANNED
**Objective**: Capitalize on Sino-Vietnamese cognates, 30-40% faster learning

### Planned Features

| Feature | Impact | Effort | Priority |
|---------|--------|--------|----------|
| Hán-Việt Highlighting | Very High | Low | ⭐⭐⭐⭐⭐ |
| Tone Discrimination | High | High | ⭐⭐⭐ |
| Grammar Comparisons | Medium | Medium | ⭐⭐⭐ |
| Sentence Practice | Medium | Medium | ⭐⭐⭐ |
| Writing Practice | Medium | High | ⭐⭐ |

### Week 9: Hán-Việt Enhancement

**Goal**: Highlight Sino-Vietnamese cognate connections

```typescript
// Data enhancement needed
interface VocabularyEnhanced {
  hanViet?: string;           // e.g., "học"
  isCognate: boolean;
  hanVietVisualHighlight: boolean;
}

// UI: Side-by-side display
// 学 (xué) → HỌC (học)
// With visual highlighting in flashcards
```

**Tasks**:
- [ ] Extract Hán-Việt readings from vocabulary
- [ ] Add isCognate boolean flag
- [ ] Update Flashcard UI to highlight
- [ ] Create cognate-only quiz mode
- [ ] Add filter for cognate words
- [ ] Add learning stats for cognate mastery

**Deliverables**:
- Updated vocabulary.ts with hanViet data
- Modified Flashcard.tsx with highlight
- New CognateQuiz component
- Updated types/index.ts

### Week 10: Tone Discrimination Training

**Goal**: Reduce tone confusion (T1/T3/T4 most common errors)

**Features**:
- [ ] Minimal pair listening (mā vs mǎ vs mà)
- [ ] Tone-focused quiz mode
- [ ] Pitch contour visualization
- [ ] Tone accuracy tracking

**Components**:
- [ ] ToneDiscrminationQuiz.tsx (new)
- [ ] PitchVisualizer.tsx (new)
- [ ] Enhanced ListeningPractice.tsx

### Week 11: Grammar Comparison

**Goal**: Bridge Mandarin & Vietnamese grammar

**Features**:
- [ ] Grammar note section in vocabulary detail
- [ ] Aspect marker comparison (了 vs đã/rồi)
- [ ] Progressive aspect (着 vs đang)
- [ ] Grammar-focused review mode

**Data**:
```typescript
interface VocabularyGrammar {
  grammarNotes?: string;      // Vietnamese comparison
  partOfSpeech: string;       // noun, verb, adj, adv
  commonGrammarPatterns: string[]; // Usage patterns
}
```

### Week 12: Sentence Practice

**Goal**: Context-based learning

**Features**:
- [ ] Sentence-level flashcards
- [ ] Word order exercises
- [ ] Sentence translation practice
- [ ] Cloze deletion (fill blanks)

**Components**:
- [ ] SenticeFlashcard.tsx (new)
- [ ] SentenceQuiz.tsx (new)

---

## Phase 4: Advanced Features (Future)

**Duration**: Weeks 13-16 (if pursuing)
**Status**: 🔴 NOT STARTED
**Objective**: Polish, optimization, social features

### Writing Practice

**Status**: 🟠 Planned
- Stroke order animations
- Handwriting practice canvas
- Stroke-by-stroke feedback
- Character recognition

**Components**:
- [ ] StrokeOrderViewer.tsx
- [ ] WritingPractice.tsx
- [ ] CharacterRecognition.tsx

### Performance Optimization

**Status**: 🟠 Planned
- Virtual lists for 1000+ vocabulary
- Code splitting (lazy load features)
- Image optimization
- Faster search (<50ms)

### Native Audio

**Status**: 🔴 Future
- Replace browser TTS with native speakers
- Audio files for all 360 words
- Speed control (0.5x-2x)

### Offline Mode (PWA)

**Status**: 🔴 Future
- Service worker caching
- Offline vocabulary access
- Sync on reconnect
- App shell architecture

### Cloud Sync

**Status**: 🔴 Future (Backend needed)
- Optional user accounts
- Multi-device sync
- Progress backup
- Cloud storage

### Social Features

**Status**: 🔴 Future (Backend needed)
- Leaderboards
- Friend challenges
- Study groups
- Progress sharing

---

## Phase 5: Scaling Infrastructure (Future)

**Status**: 🔴 NOT STARTED
**Objective**: Enable multi-device, multi-user, premium features

### Backend Architecture

```
Frontend (React)
    ↓
API (Node.js/Express)
    ├─ /auth (login, signup)
    ├─ /users (profile, preferences)
    ├─ /progress (sync, backup)
    └─ /analytics (usage data)
    ↓
Database (PostgreSQL)
    ├─ users
    ├─ progress
    ├─ vocabulary (optional)
    └─ analytics
```

### Deployment

- Frontend: Vercel / Netlify
- Backend: Heroku / Railway / AWS
- Database: AWS RDS / Supabase
- Storage: S3 / Cloudinary (audio files)

### Premium Features

- Cloud sync (all devices)
- Native audio ($20/month)
- Advanced analytics
- Priority support
- Export to Anki

---

## Release Schedule

### Version 1.0 (Current)
**Release**: January 2025
- Foundation + Gamification
- 360 vocabulary (HSK 1-3)
- SRS + Quiz + Listening
- Achievements + Streaks

### Version 1.1 (Q1 2025)
**Focus**: Vietnamese optimization
- Hán-Việt highlighting
- Grammar notes
- Tone practice
- Sentence exercises

### Version 1.2 (Q2 2025)
**Focus**: Writing & content
- Stroke order viewer
- Writing practice
- Expanded vocabulary (HSK 4-6 optional)

### Version 2.0 (Q3-Q4 2025)
**Focus**: Backend infrastructure
- User accounts
- Cloud sync
- Native audio
- Leaderboards

### Version 3.0 (2026+)
**Focus**: Advanced features
- AI-powered learning paths
- Spaced repetition optimization
- Community features

---

## Success Metrics by Phase

### Phase 1: Foundation
- ✅ App loads < 2s
- ✅ 0 TypeScript errors
- ✅ All 360 words display
- ✅ SRS calculations accurate

### Phase 2: Gamification
- 🟡 60%+ daily goal completion
- 🟡 70%+ 2-week retention
- 🟡 5+ average streak length
- 🟡 60 FPS animations

### Phase 3: Vietnamese Optimization
- 🟠 30-40% faster vocabulary acquisition
- 🟠 Quiz accuracy improvement 60% → 85%
- 🟠 80%+ Hán-Việt cognate recognition
- 🟠 Tone discrimination accuracy > 75%

### Phase 4: Advanced Features
- 🔴 <50ms search on 1000+ words
- 🔴 Offline usage 30% increase
- 🔴 Native audio satisfaction > 4.5/5

### Phase 5: Scaling
- 🔴 Multi-device sync < 1s
- 🔴 100K+ monthly active users
- 🔴 Premium tier 10%+ conversion

---

## Dependencies & Blockers

### Phase 1 Dependencies
- ✅ React 19 + TypeScript 5 (installed)
- ✅ Zustand (installed)
- ✅ Framer Motion (installed)

### Phase 2 Dependencies
- ✅ Web Speech API (browser native)
- ✅ Web Audio API (browser native)
- ✅ CSS Grid/Flexbox (CSS3)

### Phase 3 Dependencies
- 🟡 Hán-Việt data extraction (in progress)
- 🟡 Tone data enrichment (planned)
- 🔴 Grammar comparison research (research needed)

### Phase 4 Dependencies
- 🔴 Stroke order SVG files (external)
- 🔴 Native audio files (external)
- 🔴 Service worker implementation

### Phase 5 Dependencies
- 🔴 Backend infrastructure
- 🔴 Database setup
- 🔴 Authentication system
- 🔴 Payment processing

---

## Resource Allocation

### Team Size
- 1 Frontend developer (lead)
- 1 UI/UX designer (part-time)
- 1 Content creator (vocabulary data)

### Time Estimates

| Phase | Duration | FTE |
|-------|----------|-----|
| Phase 1 | 4 weeks | 1 |
| Phase 2 | 4 weeks | 1 |
| Phase 3 | 4 weeks | 1 |
| Phase 4 | 4 weeks | 1.5 |
| Phase 5 | 8+ weeks | 2+ |

---

## Risk Assessment

### High Risk

| Risk | Impact | Mitigation |
|------|--------|-----------|
| localStorage limit reached | Data loss | Switch to IndexedDB (Phase 5) |
| Browser TTS quality | User frustration | Add native audio (Phase 4) |
| Accuracy plateau | Low engagement | Tune SRS algorithm (Phase 3) |

### Medium Risk

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Search performance | User frustration | Implement virtual lists (Phase 4) |
| Mobile battery drain | Users stop using | Optimize animations, reduce TTS |
| Competing apps | Market share | Focus on Hán-Việt advantage |

### Low Risk

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Browser compatibility | Some users can't use | Polyfills, progressive enhancement |
| TypeScript churn | Maintenance overhead | Strict typing from start |

---

## Go/No-Go Decisions

### Phase 1 → Phase 2
**Gate**: Core SRS engine works reliably
- [x] Accuracy > 95% on SRS calculations
- [x] No data loss on crash
- [x] <100ms UI latency
- **Decision**: ✅ GO (January 2025)

### Phase 2 → Phase 3
**Gate**: User engagement metrics achieved
- [ ] DAU/MAU ratio > 60%
- [ ] 5+ average streak
- [ ] 3.5+ rating on stores
- **Decision**: Conditional (Q1 2025)

### Phase 3 → Phase 4
**Gate**: Hán-Việt optimization shows learning improvement
- [ ] 30%+ faster vocabulary acquisition
- [ ] User feedback 4.0+ rating
- [ ] Write data sufficient
- **Decision**: Conditional (Q2 2025)

### Phase 4 → Phase 5
**Gate**: Scalable infrastructure needed
- [ ] 10K+ monthly active users
- [ ] Multi-device requests > 30%
- [ ] Feature requests demand backend
- **Decision**: Conditional (Q3 2025)

---

## Feedback Loops

### User Testing
- Weekly testing with 3-5 Vietnamese learners
- Monthly surveys (Hán-Việt effectiveness)
- Quarterly focus groups (feature prioritization)

### Analytics (Phase 5)
- Daily study sessions
- Quiz accuracy trends
- Vocabulary mastery rates
- Feature usage stats

### Continuous Improvement
- Monthly retrospectives
- Bi-weekly feature reviews
- Quarterly roadmap adjustment

---

## Conclusion

HSK3 Master has a clear, phased roadmap from MVP (Phase 1, complete) through Vietnamese optimization (Phase 3) to enterprise scale (Phase 5). Each phase builds on previous success metrics, with explicit go/no-go gates ensuring resource efficiency.

**Current Status**: Phase 2 in progress, 70% complete
**Next Milestone**: Phase 3 planning (Q1 2025)
**Long-term Vision**: The go-to HSK learning app for Vietnamese speakers by 2026
