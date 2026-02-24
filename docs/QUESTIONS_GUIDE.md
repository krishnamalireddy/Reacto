# Adding Questions to Reacto

## Current Setup

- **90 questions** in `src/data/questions.json` (50 JavaScript + 40 React)
- Each level gets **5 unique questions** (boss levels get 8)
- Questions are assigned by level index to ensure variety

## Adding More Questions

### Option 1: Edit questions.json

1. Open `src/data/questions.json`
2. Add new objects following this structure:

```json
{
  "id": "js-51",
  "world": "world-js",
  "topic": "Variables",
  "difficulty": "easy",
  "type": "multiple_choice",
  "question": "Your question text?",
  "code": "optional code snippet",
  "options": ["A", "B", "C", "D"],
  "correctAnswer": "A",
  "explanation": "Why A is correct."
}
```

**Question types:** `multiple_choice`, `true_false`, `fill_blank`, `output_prediction`, `arrange_order`, `spot_bug`

**Worlds:** `world-js`, `world-react`

**Difficulty:** `easy`, `medium`, `hard`

### Option 2: Firebase Firestore (for 1000+ questions)

When you set up Firebase (Step 7), create a `questions` collection:

```
questions/
  {questionId}/
    world: string
    topic: string
    difficulty: string
    type: string
    question: string
    code?: string
    options?: string[]
    correctAnswer: string | string[]
    explanation: string
```

**Import script:** Use Firebase Admin SDK or a Node script to bulk-import from `questions.json`:

```bash
# Example: node scripts/import-questions.js
```

### Option 3: Admin Dashboard (future)

A web dashboard could be built to:
- Add/edit/delete questions
- Bulk import from CSV/JSON
- Preview questions

## Scaling to 1000 Questions

1. **Expand questions.json** – Add more questions (can grow to 500+ in JSON)
2. **Migrate to Firebase** – Move to Firestore for unlimited questions
3. **Add FirebaseService** – Fetch questions by world/level from Firestore
4. **Cache locally** – Use AsyncStorage to cache for offline play
