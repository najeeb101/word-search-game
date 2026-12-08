// Grid generation utility
// Creates complete word search grids with words and random filler letters

import { getAllowedDirections, tryPlaceWord } from './wordPlacement';
import { getGridWord } from '../config/levels';

/**
 * Generate a random letter (A-Z)
 * @returns {string} Random uppercase letter
 */
const getRandomLetter = () => {
    // Weighted letter distribution for more balanced, readable grids
    // Includes more vowels and common consonants
    const letters = 'AAAAAEEEEEEIIIIIOOOOUUUUBCDDFGGHHJKLMNNNPQRRSSSTTTTVWXYZ';
    return letters[Math.floor(Math.random() * letters.length)];
};

/**
 * Create an empty grid
 * @param {number} size - Grid size (size x size)
 * @returns {Array} 2D array filled with null
 */
const createEmptyGrid = (size) => {
    return Array(size).fill(null).map(() => Array(size).fill(null));
};

/**
 * Fill empty cells with random letters
 * @param {Array} grid - 2D array representing the grid
 */
const fillEmptyCells = (grid) => {
    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[row].length; col++) {
            if (grid[row][col] === null) {
                grid[row][col] = getRandomLetter();
            }
        }
    }
};

// How many fresh grids to try before giving up on placing every word.
// A single attempt can fail when random placement runs out of tries,
// which would leave a word in the list that is not in the grid.
const MAX_GRID_ATTEMPTS = 50;

/**
 * Place all words on a fresh empty grid (no filler letters yet)
 * @param {Array} words - Array of words to place
 * @param {number} size - Grid size
 * @param {number} level - Current level (determines allowed directions)
 * @returns {Object} Grid array and the placements that succeeded
 */
const placeAllWords = (words, size, level) => {
    const grid = createEmptyGrid(size);
    const allowedDirections = getAllowedDirections(level);
    const placements = [];

    // Sort words by grid length (longest first) for better placement success.
    // getGridWord strips spaces so the sort reflects actual cells needed.
    const sortedWords = [...words].sort(
        (a, b) => getGridWord(b).length - getGridWord(a).length
    );

    for (const word of sortedWords) {
        // Strip spaces — the grid contains only letters, no blank cells
        const gridWord = getGridWord(word);
        const placement = tryPlaceWord(grid, gridWord, allowedDirections);

        if (placement) {
            // Tag the placement with the original config word so the hint
            // system can look it up by display/config word later.
            placements.push({ ...placement, configWord: word });
        }
    }

    return { grid, placements };
};

/**
 * Generate a complete word search grid.
 * Retries with a fresh grid until every word is placed, so a level can
 * always be finished.
 * @param {Array} words - Array of words to place
 * @param {number} size - Grid size
 * @param {number} level - Current level (determines allowed directions)
 * @returns {Object} Grid data with grid array and word placements
 */
export const generateGrid = (words, size, level) => {
    let best = null;

    for (let attempt = 0; attempt < MAX_GRID_ATTEMPTS; attempt++) {
        const result = placeAllWords(words, size, level);
        if (!best || result.placements.length > best.placements.length) {
            best = result;
        }
        if (result.placements.length === words.length) break;
    }

    if (best.placements.length < words.length) {
        const placed = new Set(best.placements.map((p) => p.configWord));
        words
            .filter((word) => !placed.has(word))
            .forEach((word) => console.warn(`Failed to place word: ${word}`));
    }

    // Fill remaining cells with random letters
    fillEmptyCells(best.grid);

    return {
        grid: best.grid,
        placements: best.placements,
        size,
        level,
    };
};

/**
 * Get cell value from grid
 * @param {Array} grid - 2D grid array
 * @param {number} row - Row index
 * @param {number} col - Column index
 * @returns {string|null} Cell value or null
 */
export const getCellValue = (grid, row, col) => {
    if (row < 0 || row >= grid.length || col < 0 || col >= grid[0].length) {
        return null;
    }
    return grid[row][col];
};
