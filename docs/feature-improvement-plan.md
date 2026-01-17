# HSK App Feature Improvement Plan
**Based on Research: Effective HSK Learning for Vietnamese Learners**

---

## Current App Analysis

### What We Have
| Feature | Status | Quality |
|---------|--------|---------|
| Vocabulary Data (360 words HSK 1-3) | ✅ Complete | High - includes radicals, mnemonics, examples |
| Spaced Repetition (SM-2 algorithm) | ✅ Complete | Good - needs refinement |
| Flashcard Learning | ✅ Complete | Good |
| Quiz (3 types: meaning/character/pinyin) | ✅ Complete | Basic |
| Progress Tracking | ✅ Complete | Basic |
| HSK Level Filtering | ✅ Complete | Good |
| Radical Reference | ✅ Complete | Good |
| Vietnamese Meanings | ✅ Complete | Already in data! |
| Audio (TTS) | ✅ Complete | Basic (browser TTS) |

### What's Missing (Based on Research)

---

## Priority 1: HIGH IMPACT - Vietnamese Learner Specific
*Research shows 30-40% faster learning with these features*

### 1.1 Sino-Vietnamese Cognate Highlighting
**Impact:** 30-40% vocabulary recognition boost
**Effort:** Low

Current data already has Vietnamese meanings. Add:
- Visual highlight showing Hán-Việt connection
- Side-by-side display: 学 (xué) → học
- Filter to show only cognate words for quick wins

```
Example UI:
┌─────────────────────────────────┐
│ 学 (xué)                        │
│ ────────────────────────────────│
│ 🇻🇳 Hán-Việt: HỌC               │  ← NEW: Highlight cognate
│ Nghĩa: học, học tập             │
│ English: to study               │
└─────────────────────────────────┘
```

### 1.2 Tone Discrimination Drills
**Impact:** 40-50% reduction in tone confusion errors
**Effort:** Medium

Vietnamese learners struggle with Mandarin T1/T3/T4. Add:
- Minimal pair listening exercises (mā vs mǎ vs mà)
- Tone-focused quiz mode
- Visual pitch contour comparison

### 1.3 Vietnamese Grammar Comparison
**Impact:** Faster grammar acquisition
**Effort:** Medium

Add grammar notes comparing Vietnamese ↔ Mandarin:
- 了 vs đã/rồi
- 着 vs đang
- Aspect system differences

---

## Priority 2: PROVEN METHODS - Gamification
*Research shows 40-60% improvement in engagement*

### 2.1 Enhanced Streak System
**Current:** Basic streak counter
**Improved:**
- Streak freeze (1 per week)
- Streak milestones with rewards (7, 30, 100 days)
- Visual streak calendar (GitHub-style heatmap)

### 2.2 Daily Goals & Challenges
- Customizable daily word goal
- Daily challenges (5 new words, 20 reviews)
- Weekly challenges (cognate discovery, radical mastery)
- Achievement badges system

### 2.3 Progress Visualization
- Character count progress bar (150/360 learned)
- HSK level completion percentage
- Weekly/monthly study time charts
- Accuracy trends over time

### 2.4 XP & Level System
- Earn XP for: new words, reviews, quiz scores, streaks
- Level up with accumulated XP
- Unlock features/themes at higher levels

---

## Priority 3: LEARNING ENHANCEMENT

### 3.1 Listening Practice Mode
**Impact:** Critical for HSK exam preparation
**Features:**
- Audio-only flashcards (hear → guess meaning)
- Speed control (0.5x, 0.75x, 1x, 1.25x)
- Native speaker audio (upgrade from TTS)
- Dictation exercises

### 3.2 Enhanced Quiz Types
**Current:** 3 types (meaning, character, pinyin)
**Add:**
- Listening quiz (audio → choose answer)
- Sentence fill-in-the-blank
- Character matching (drag & drop)
- Timed challenge mode
- HSK mock exam format

### 3.3 Writing Practice
**Impact:** Required for new HSK 3.0
**Features:**
- Stroke order animation viewer
- Handwriting practice canvas
- Stroke-by-stroke feedback
- Recognition vs production mode toggle

### 3.4 Sentence Practice
**Current:** Example sentences shown but not practiced
**Add:**
- Sentence flashcards
- Sentence reconstruction (word ordering)
- Translation practice (Vietnamese → Chinese)
- Cloze deletion (fill missing word)

---

## Priority 4: SMART FEATURES

### 4.1 Weak Word Focus
- Automatically identify difficult words (low accuracy)
- Extra review sessions for weak words
- Difficulty-based scheduling adjustment

### 4.2 Study Statistics Dashboard
- Words learned per day/week/month
- Review accuracy over time
- Time spent studying
- Predicted mastery date
- Comparison with average learners

### 4.3 Spaced Repetition Improvements
- Adjustable intervals
- "Bury" option to skip for today
- "Suspend" option to remove from rotation
- Manual next review date setting

### 4.4 Offline Mode
**Impact:** +30% usage (research finding)
- Cache vocabulary data locally
- Offline flashcard sessions
- Sync when back online

---

## Priority 5: SOCIAL & MOTIVATION

### 5.1 Study Reminders
- Customizable notification times
- Smart reminders based on study patterns
- Streak protection reminders

### 5.2 Export & Backup
- Export progress to JSON/CSV
- Anki deck export
- Import from other apps
- Cloud sync (optional)

---

## Implementation Phases

### Phase 1: Quick Wins (1-2 weeks)
1. ✅ Sino-Vietnamese cognate highlighting
2. ✅ Enhanced streak system with calendar
3. ✅ Daily goals setting
4. ✅ Better progress visualization

### Phase 2: Core Features (2-4 weeks)
1. ✅ Listening practice mode
2. ✅ Enhanced quiz types
3. ✅ Study statistics dashboard
4. ✅ Weak word focus

### Phase 3: Advanced Features (4-6 weeks)
1. ✅ Writing practice with stroke order
2. ✅ Sentence practice
3. ✅ Tone discrimination drills
4. ✅ Achievement system

### Phase 4: Polish (ongoing)
1. ✅ Native audio (if budget allows)
2. ✅ Offline mode
3. ✅ Social features
4. ✅ Performance optimization

---

## Recommended First Implementation

Based on research ROI, implement in this order:

| # | Feature | Impact | Effort | Priority |
|---|---------|--------|--------|----------|
| 1 | Sino-Vietnamese Cognate Highlight | Very High | Low | ⭐⭐⭐⭐⭐ |
| 2 | Daily Goals & Streak Calendar | High | Low | ⭐⭐⭐⭐⭐ |
| 3 | Listening Quiz Mode | High | Medium | ⭐⭐⭐⭐ |
| 4 | Study Statistics | High | Medium | ⭐⭐⭐⭐ |
| 5 | Weak Word Focus | High | Medium | ⭐⭐⭐⭐ |
| 6 | Sentence Practice | Medium | Medium | ⭐⭐⭐ |
| 7 | Tone Drills | High | High | ⭐⭐⭐ |
| 8 | Writing Practice | Medium | High | ⭐⭐⭐ |
| 9 | Achievement System | Medium | Medium | ⭐⭐ |

---

## Data Enhancements Needed

### Vocabulary Data Additions
```typescript
interface VocabularyEnhanced {
  // Existing fields...

  // NEW: Sino-Vietnamese
  hanViet?: string;           // Hán-Việt reading (e.g., "học")
  isCognate: boolean;         // Is it a cognate word?

  // NEW: Tones
  toneNumber: number;         // 1, 2, 3, 4, or 5 (neutral)
  toneConfusionRisk: 'low' | 'medium' | 'high';

  // NEW: Audio
  audioUrl?: string;          // Native speaker audio file

  // NEW: Writing
  strokeOrderGif?: string;    // Stroke order animation
  strokeCount: number;        // Already exists

  // NEW: Grammar
  partOfSpeech: string;       // noun, verb, adj, etc.
  grammarNotes?: string;      // Vietnamese comparison notes
}
```

---

## Sources
- Research Report: `hsk-vietnamese-learners-research-report.md`
- App Analysis: Current codebase review
- Best Practices: Anki, SuperTest, HelloChinese features
