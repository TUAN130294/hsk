# HSK3 Master - Code Standards & Implementation Guidelines

## Naming Conventions

### Files & Directories
```
✅ CORRECT:
  src/components/LearnSession.tsx        # Component files: PascalCase
  src/hooks/useSoundEffects.ts           # Hook files: camelCase prefix + PascalCase
  src/data/vocabulary.ts                 # Data files: camelCase
  src/store/useAppStore.ts               # Store files: camelCase with 'use' prefix
  src/types/index.ts                     # Type files: camelCase

❌ AVOID:
  src/components/learn-session.tsx       # kebab-case for components
  src/LearnSession.tsx                   # Root-level component files
  src/Store.ts                           # Store without 'use' prefix
  src/get-vocabulary.ts                  # Utility with 'get' prefix
```

### Variables & Functions
```typescript
// ✅ CORRECT
const currentView: ViewMode = 'learn'
const cardProgress: Record<number, CardProgress> = {}
const calculateSRS = (card: CardProgress, rating: DifficultyRating): CardProgress => {}
const isFlipped = true
const getUserStats = (): UserStats => {}

// ❌ AVOID
const v = 'learn'                    // Single letter (except loop counters)
const current_view = 'learn'         // snake_case
const CURRENTVIEW = 'learn'          // UPPER_CASE for non-constants
const calculateSrs = {}              // Mixed case in acronyms
const get_user_stats = () => {}     // snake_case functions
```

### Constants & Enums
```typescript
// ✅ CORRECT
const XP_REWARDS = {
  newWord: 10,
  review: 5,
} as const

const LEVEL_THRESHOLDS = [0, 100, 250, 500] as const

enum ViewMode {
  DASHBOARD = 'dashboard',
  LEARN = 'learn',
}

// ❌ AVOID
const xpRewards = {}               // camelCase for constants
const Level_Thresholds = []        // Mixed case
const VIEW_MODE = 'learn'          // UPPER_CASE for non-constants
```

### Types & Interfaces
```typescript
// ✅ CORRECT
interface Vocabulary {
  id: number
  character: string
}

type ViewMode = 'dashboard' | 'learn' | 'quiz'

type DifficultyRating = 1 | 2 | 3 | 4 | 5

// ❌ AVOID
interface vocabulary {}             // lowercase
type VMode = 'dashboard'            // Abbreviated types
interface IVocabulary {}            # Hungarian notation
```

---

## Component Structure

### Anatomy of a React Component
```typescript
// src/components/YourComponent.tsx

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { Vocabulary } from '../types'
import { Button } from './shared/Button'

/**
 * YourComponent - Brief one-liner description
 * Handles [specific responsibility], shows [what user sees]
 *
 * Dependencies: useAppStore for [what data]
 * Side Effects: Updates [what state] on mount
 */
export function YourComponent(): JSX.Element {
  // 1. Hooks (useState, useEffect, custom hooks)
  const [isOpen, setIsOpen] = useState(false)
  const { vocabulary, currentView } = useAppStore()

  // 2. Derived state / calculations
  const filteredVocab = vocabulary.filter(v => v.hskLevel === 3)
  const totalWords = filteredVocab.length

  // 3. Event handlers
  const handleClick = (): void => {
    setIsOpen(!isOpen)
  }

  // 4. Effects (side effects last)
  useEffect(() => {
    // Initialization
  }, [])

  // 5. Render
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="component-class"
    >
      <button onClick={handleClick}>
        {isOpen ? 'Close' : 'Open'}
      </button>
      <p>Total: {totalWords} words</p>
    </motion.div>
  )
}
```

### Component Size Guidelines
```
✅ OPTIMAL: 100-150 LOC
  - Single, focused responsibility
  - Easy to test & maintain
  - Clear props & return type

⚠️ ACCEPTABLE: 150-200 LOC
  - Complex logic but still cohesive
  - Consider extracting sub-components

❌ TOO LARGE: 200+ LOC
  - Split into smaller components
  - Extract custom hooks for logic
  - Use composition pattern
```

### Component Props Pattern
```typescript
// ✅ CORRECT - Explicit, typed props
interface FlashCardProps {
  vocabulary: Vocabulary
  onRate: (rating: DifficultyRating) => void
  isFlipped: boolean
  autoPlayAudio?: boolean
}

export function FlashCard({
  vocabulary,
  onRate,
  isFlipped,
  autoPlayAudio = true,
}: FlashCardProps): JSX.Element {
  // Component body
}

// ❌ AVOID - Implicit, untyped
export function FlashCard(props): JSX.Element {
  const { vocabulary, onRate } = props
  // Missing types, unclear what props accepted
}
```

---

## State Management (Zustand)

### Store Pattern
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  // State variables
  currentView: ViewMode
  vocabulary: Vocabulary[]

  // Setters
  setCurrentView: (view: ViewMode) => void
  setVocabulary: (vocab: Vocabulary[]) => void

  // Computed/Complex methods
  getFilteredVocabulary: () => Vocabulary[]
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentView: 'dashboard',
      vocabulary: [],

      // Simple setters
      setCurrentView: (view) => set({ currentView: view }),

      // Complex methods
      getFilteredVocabulary: () => {
        const { vocabulary, /* other state */ } = get()
        return vocabulary.filter(/* logic */)
      },
    }),
    {
      name: 'hsk3-storage',
      version: 3, // Increment on schema changes
    }
  )
)
```

### Using Store in Components
```typescript
export function Dashboard(): JSX.Element {
  // ✅ CORRECT - Selective subscription
  const { stats, currentStreak } = useAppStore(state => ({
    stats: state.stats,
    currentStreak: state.currentStreak,
  }))

  // ❌ AVOID - Full store subscription
  const store = useAppStore()
  const stats = store.stats

  return <div>{stats.totalXP} XP</div>
}
```

---

## Type System (TypeScript)

### Type Definitions Location
```typescript
// src/types/index.ts - Centralized types

// ✅ CORRECT - Semantic types
type ViewMode = 'dashboard' | 'learn' | 'quiz'
type DifficultyRating = 1 | 2 | 3 | 4 | 5
type QuizMode = 'standard' | 'listening' | 'timed' | 'hard'

// In components
const mode: QuizMode = 'listening'

// ❌ AVOID - Magic strings
const mode = 'listening' // What's valid? No IDE help
const view = 'learn' as any
```

### Interface vs Type
```typescript
// Use INTERFACE for:
// - Objects that can be extended
// - Public API contracts

interface Vocabulary {
  id: number
  character: string
}

// Use TYPE for:
// - Unions, primitives
// - Type aliases
// - Exact fixed shapes

type DifficultyRating = 1 | 2 | 3 | 4 | 5
type ViewMode = 'dashboard' | 'learn' | 'quiz'
```

### Generic Types
```typescript
// ✅ CORRECT - Reusable with generics
interface ApiResponse<T> {
  success: boolean
  data: T
  error?: string
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string }

// In use
const vocabResponse: ApiResponse<Vocabulary[]> = { /* ... */ }

// ❌ AVOID - Specific types for everything
interface VocabularyResponse {
  success: boolean
  data: Vocabulary[]
}

interface StatsResponse {
  success: boolean
  data: UserStats
}
```

---

## Styling

### CSS Organization
```css
/* src/index.css */

/* 1. CSS Variables (at root) */
:root {
  --primary: #3b82f6;
  --accent: #8b5cf6;
  --glass-light: rgba(255, 255, 255, 0.1);
}

/* 2. Global styles */
* {
  box-sizing: border-box;
}

body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: system-ui, sans-serif;
}

/* 3. Component-scoped classes (BEM pattern) */
.flashcard {
  border: 1px solid var(--border-color);
  padding: 1rem;
}

.flashcard__front {
  display: flex;
  align-items: center;
}

.flashcard__front--flipped {
  transform: rotateY(180deg);
}

.flashcard__button {
  background: var(--primary);
  border: none;
  cursor: pointer;
}

.flashcard__button:hover {
  background: var(--primary-dark);
}

/* 4. Animations (at end) */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Tailwind Alternative (if adopting)
```jsx
// If migrating to Tailwind (future)
<div className="flex items-center justify-between gap-4 p-4 bg-slate-900 rounded-lg">
  <h2 className="text-lg font-semibold text-white">Vocabulary</h2>
  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors">
    Learn
  </button>
</div>
```

---

## Error Handling

### Try-Catch Pattern
```typescript
// ✅ CORRECT - Specific error handling
try {
  const stored = localStorage.getItem('hsk3-storage')
  if (!stored) return defaultState
  return JSON.parse(stored) as PersistedState
} catch (error) {
  console.error('Failed to load from storage:', error)
  // Don't rethrow - provide fallback
  return defaultState
}

// ❌ AVOID - Swallowing errors silently
try {
  const data = JSON.parse(stored)
} catch (e) {
  // Silent fail, app breaks later
}

// ❌ AVOID - Generic error handling
try {
  complexOperation()
} catch (error) {
  console.log('Error') // Not helpful
  throw error // Don't provide fallback
}
```

### Validation Pattern
```typescript
// ✅ CORRECT - Defensive validation
function updateProgress(vocabId: number, rating: DifficultyRating): void {
  if (!Number.isInteger(vocabId) || vocabId < 1) {
    throw new Error(`Invalid vocabId: ${vocabId}`)
  }

  if (![1, 2, 3, 4, 5].includes(rating)) {
    throw new Error(`Invalid rating: ${rating}`)
  }

  // Safe to proceed
  const updated = calculateSRS(card, rating)
  set(updated)
}

// ❌ AVOID - No validation
function updateProgress(vocabId, rating) {
  const updated = calculateSRS(card, rating)
  set(updated)
}
```

---

## Performance Guidelines

### Memoization
```typescript
// ✅ Use React.memo for expensive renders
interface VocabItemProps {
  vocab: Vocabulary
  onSelect: (id: number) => void
}

export const VocabItem = React.memo(function VocabItem({
  vocab,
  onSelect,
}: VocabItemProps) {
  return (
    <div onClick={() => onSelect(vocab.id)}>
      {vocab.character}
    </div>
  )
})

// ✅ Use useMemo for expensive calculations
const expensiveValue = useMemo(() => {
  return vocabulary.filter(v => v.hskLevel === 3)
                   .sort((a, b) => a.character.localeCompare(b.character))
}, [vocabulary])

// ✅ Use useCallback for event handlers in deps
const handleClick = useCallback(() => {
  updateProgress(vocabId, rating)
}, [vocabId, rating])
```

### Search Optimization
```typescript
// ✅ Debounce search input
const [searchQuery, setSearchQuery] = useState('')

const debouncedSearch = useMemo(() => {
  return debounce((query: string) => {
    setSearchQuery(query)
  }, 300)
}, [])

// ✅ Filter with O(n) complexity maximum
const filtered = vocabulary.filter(v =>
  v.character.includes(searchQuery) ||
  v.meaning.includes(searchQuery)
)
```

---

## Testing Standards

### Unit Test Pattern
```typescript
// src/store/__tests__/useAppStore.test.ts

import { renderHook, act } from '@testing-library/react'
import { useAppStore } from '../useAppStore'

describe('useAppStore', () => {
  beforeEach(() => {
    // Clear store state before each test
    useAppStore.setState({
      vocabulary: [],
      stats: initialStats,
    })
  })

  it('should update card progress with SRS calculation', () => {
    const { result } = renderHook(() => useAppStore())

    act(() => {
      result.current.updateCardProgress(1, 4)
    })

    expect(result.current.cardProgress[1].repetitions).toBe(1)
    expect(result.current.cardProgress[1].status).toBe('learned')
  })

  it('should not allow invalid difficulty ratings', () => {
    const { result } = renderHook(() => useAppStore())

    expect(() => {
      result.current.updateCardProgress(1, 6)
    }).toThrow()
  })
})
```

---

## Documentation Standards

### JSDoc Comments
```typescript
/**
 * Calculates next review interval using SM-2 algorithm
 *
 * @param card - Current card progress state
 * @param rating - User's difficulty rating (1-5)
 * @returns Updated card with new interval & ease factor
 * @throws Error if rating invalid or card undefined
 *
 * Algorithm:
 * - Rating < 3: Reset interval to 1 day
 * - Rating >= 3: interval = interval * easeFactor
 * - Ease factor adjusted based on rating variance
 *
 * @example
 * const updated = calculateSRS(card, 4)
 * console.log(updated.nextReviewDate) // 7 days from now
 */
export function calculateSRS(
  card: CardProgress,
  rating: DifficultyRating
): CardProgress {
  // Implementation
}

/**
 * Component: Interactive flashcard with flip animation
 *
 * Displays vocabulary on front, meaning on back
 * Plays audio on front display
 *
 * @props vocabulary - Word to display
 * @props onRate - Callback when user rates difficulty
 * @props isFlipped - Controlled flip state
 * @props autoPlayAudio - Auto-play TTS on mount (default: true)
 */
```

### Component Comments
```typescript
// ✅ GOOD - Brief, explains 'why'
// Debounce search to prevent excessive filtering calculations
const [searchQuery, setSearchQuery] = useState('')

// ❌ POOR - Explains 'what', which is obvious from code
// Set the search query state variable to empty string
const [searchQuery, setSearchQuery] = useState('')

// ❌ AVOID - Misleading comments
// TODO: This is a hack (but never fixed)
const someValue = calculateWeirdLogic() // This shouldn't work but does
```

---

## Git Commit Standards

### Commit Message Format
```
<type>: <subject>

<body>

<footer>

TYPES:
  feat:     New feature
  fix:      Bug fix
  refactor: Code refactoring
  perf:     Performance improvement
  test:     Test additions/fixes
  docs:     Documentation
  style:    Formatting, missing semicolons, etc.
  chore:    Build, dependencies
```

### Examples
```
✅ feat: Add listening practice mode

Implement audio-based vocabulary practice with:
- Web Speech API TTS for pronunciation
- User input validation
- Accuracy tracking in stats

Closes #42

---

✅ fix: Correct SRS ease factor clamping

Ease factor should never drop below 1.3
Previous logic allowed values near 1.0
Adjusted calculation in calculateSRS()

---

❌ Fixed bugs
❌ Updated files
❌ Random fixes to get tests passing
```

---

## Development Checklist

Before submitting code:

- [ ] **Naming**: Variables/functions follow camelCase, types PascalCase
- [ ] **Components**: Under 200 LOC, single responsibility
- [ ] **Types**: All functions have input/output types, no `any`
- [ ] **State**: Zustand for global, useState for component-local
- [ ] **Errors**: Try-catch with fallbacks, validation on inputs
- [ ] **Performance**: useMemo/useCallback for expensive operations
- [ ] **Comments**: JSDoc on public functions, explain 'why' not 'what'
- [ ] **Testing**: Unit tests for logic, integration tests for flows
- [ ] **Styling**: Use CSS variables, follow BEM naming
- [ ] **Accessibility**: Keyboard navigation, ARIA labels on interactive elements
- [ ] **Mobile**: Responsive breakpoints at 768px, 480px
- [ ] **Linting**: `npm run lint` passes
- [ ] **Build**: `npm run build` produces no errors

---

## Anti-Patterns to Avoid

| Anti-Pattern | Why Bad | Better Approach |
|--------------|---------|-----------------|
| Props drilling | Hard to refactor | Use Zustand store |
| God components | Hard to test | Split into smaller components |
| Inline objects | Re-renders children | Extract as constant |
| `any` types | Loses type safety | Use proper types/generics |
| Catch-all imports | Large bundles | Import specific exports |
| Magic numbers | Hard to understand | Extract as named constants |
| setState in render | Infinite loops | Use useEffect |
| Empty dependencies | Subtle bugs | Specify actual dependencies |

---

## Resources

- [React Best Practices](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Vite Guide](https://vitejs.dev)
- Project Architecture: `./docs/system-architecture.md`
