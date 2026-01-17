import type { Vocabulary } from '../types';
import { hsk1Vocabulary } from './hsk1-vocabulary';
import { hsk2Vocabulary } from './hsk2-vocabulary';
import { hsk3Vocabulary } from './vocabulary';

// Combined vocabulary from all HSK levels
export const allVocabulary: Vocabulary[] = [
    ...hsk1Vocabulary,
    ...hsk2Vocabulary,
    ...hsk3Vocabulary,
];

// Export individual levels for direct access
export { hsk1Vocabulary, hsk2Vocabulary, hsk3Vocabulary };

// Get vocabulary by HSK level
export function getVocabularyByLevel(level: number): Vocabulary[] {
    return allVocabulary.filter(v => v.hskLevel === level);
}

// Get vocabulary by multiple HSK levels
export function getVocabularyByLevels(levels: number[]): Vocabulary[] {
    return allVocabulary.filter(v => levels.includes(v.hskLevel));
}
