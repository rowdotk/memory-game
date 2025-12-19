# Memory Game Coding Exercise

![init](./assets/init.png)
![win](./assets/win.png)

## Overview

You'll be implementing a classic memory card game in React. The game shows a grid of face-down cards, and players flip two cards at a time trying to find matching pairs. The goal is to match all pairs in the fewest moves possible.

## Time Allocation

- **Expected time:** 30-45 minutes
- **Total time limit:** 45 minutes
- **Focus:** Core functionality over polish

## Starting Point

You've been provided with a React component boilerplate that includes:

- Basic component structure
- **Tailwind CSS styling** (complete - focus on functionality)
- **Pre-shuffled card data** (`INITIAL_CARDS` array with 16 cards, 8 pairs)

## Core Implementation (30-40 minutes)

### Step 1: Initialize & Render Cards (10 minutes)

**Combined Task:** Set up the game state and render the card grid.

**Expected Result:**

- 4x4 grid displays with all cards showing "?"
- Cards are already shuffled and ready to play

### Step 2: Card Flipping & Match Logic (20 minutes)

**Combined Task:** Implement clicking, flipping, and match detection.

**Requirements:**

- Handle card clicks
- Allow maximum 2 cards flipped at once
- Increment moves when card is flipped (minimum moves to win a game is 16 for 16 card)
- If 2 card are a match => they should stay as it is
- If no match: flip back after 1-second delay
- Check for game completion (all 8 pairs matched)

**Expected Result:**

- Click to flip cards and see emojis
- Move counter increases
- Matching pairs stay visible
- Non-matches flip back automatically
- Game recognizes completion

### Step 3: Polish & Reset (10 minutes - Optional)

**Task:** Add finishing touches.

**Requirements:**

- Display victory message when complete
- Implement reset button to restart with `INITIAL_CARDS` (and randomize)
- Handle edge cases (rapid clicking, etc.)

**Expected Result:**

- Complete playable game
- Can restart and play multiple times (optional)
