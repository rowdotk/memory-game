# Memory Game 🧠

## Setup
Execute the following command in the root folder: `npm run dev`

## Design Rationale
The game uses three separate states to manage card interactions: `checkpoint`, `correctStack`, and `incorrectStack`.

- When a card is clicked, it is added to the `checkpoint`.
- Once two cards are present, they are evaluated as a pair. 
- If they match, they are added to the `correctStack` and remain permanently revealed. 
- If they do not match, they are added to the `incorrectStack`, where they stay visible briefly.
- A timer removes cards from the `incorrectStack` in pairs after 500ms.

This allows players to click rapidly without blocking input, while preventing race conditions between card evaluation and flip-back animations.

## Demo
https://github.com/user-attachments/assets/355500b1-ad22-478e-8ced-692a6d2bac0a

