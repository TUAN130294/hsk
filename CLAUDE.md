# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HSK3 Master is a Vietnamese-Chinese vocabulary learning app for HSK Level 3 using React + TypeScript + Vite. It uses a spaced repetition system (SRS) algorithm for effective memorization and teaches vocabulary through Chinese radicals (bộ thủ).

## Development Commands

```bash
# Start development server
npm run dev

# Build for production (type-checks then builds)
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Architecture

### State Management
- **Zustand store with persistence** (`src/store/useAppStore.ts`): Single global store with localStorage persistence managing:
  - Navigation state (`ViewMode`: dashboard, learn, review, quiz, vocabulary, radicals, settings)
  - Vocabulary data and filtering
  - Card progress with SRS algorithm (`calculateSRS` function)
  - Session state (current cards, flipped state)
  - User statistics and streak tracking
  - Settings (daily cards, auto-play audio)

### SRS Algorithm
The spaced repetition logic in `useAppStore.ts` calculates:
- Review intervals based on difficulty rating (1-5)
- Ease factor adjustment using SM-2 algorithm variant
- Card status progression: new → learning → learned → mastered

### Data Model
Key types in `src/types/index.ts`:
- `Vocabulary`: Character, pinyin, meaning (Vietnamese/English), radical info, mnemonic, examples
- `CardProgress`: SRS state (interval, easeFactor, repetitions, status)
- `Radical`: Chinese radical with examples
- `QuizQuestion`: Quiz data with meaning/character/pinyin question types

### Component Structure
Components in `src/components/`:
- `Dashboard`: Stats overview and quick actions
- `LearnSession`: Flashcard-based learning with learn/review modes
- `Flashcard`: Interactive card with flip animation and TTS audio
- `Quiz`: Multiple-choice quiz (meaning, character, pinyin questions)
- `VocabularyList`: Searchable vocabulary browser with detail sidebar
- `Radicals`: Chinese radicals reference with vocabulary examples
- `Settings`: User preferences and progress reset
- `Navigation`: View switching with mobile-responsive design

### Styling
- Global CSS in `src/index.css` using CSS custom properties (variables)
- Glassmorphism design with `--glass-*` variables
- Framer Motion for animations
- Mobile-first responsive design with breakpoints at 768px and 480px

### Data
- `src/data/vocabulary.ts`: 60 HSK3 vocabulary words with radicals, mnemonics, and examples
