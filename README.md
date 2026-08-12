# Frontend Quiz App

A multilingual, browser-based quiz app that tests junior frontend knowledge across HTML, CSS, JavaScript, responsive design, accessibility, Git, and performance — with no frameworks or build tools required.

## Features

- **15 questions** covering 7 topics: HTML, CSS, JavaScript, Responsive, Accessibility, Git, Performance
- **3 languages**: English, Arabic (RTL layout), French — switchable at any time
- **Question types**: Multiple choice, True/False, Code reading, DOM, Debugging, Best practice, Tooling
- **Difficulty levels**: Easy, Medium, Hard — labeled per question
- **Score & streak tracking** updated in real time
- **Level indicator** that promotes from "Warm up" → "Good progress" → "Excellent"
- **Animated progress bar** with shimmer effect
- **Feedback animations**: correct answer pulse, wrong answer shake
- **Result screen** with percentage badge and personalized message
- **Fully responsive** — adapts to mobile at 680 px
- **Accessibility-friendly**: semantic HTML, `aria-live` feedback, `prefers-reduced-motion` support

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styles | CSS3 (custom properties, Grid, Flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Inter + Cairo (Google Fonts) |

Zero dependencies. No build step. Open `index.html` in any modern browser and play.

## File Structure

```
Frontend Quiz App/
├── index.html   # App shell and static markup
├── style.css    # Design system, layout, animations
└── script.js    # Questions data, translations, quiz logic
```

## Getting Started

```bash
# Clone or download, then just open the file
open index.html
```

Or drag `index.html` into any browser tab.

## How It Works

1. The app loads in the **start view** showing the six topic tags.
2. Click **Start Quiz** to begin the 15-question session.
3. Pick an answer — correct choices pulse green, wrong ones shake red, and the right answer is always highlighted.
4. **Next** advances to the following question with a slide-out animation.
5. After the last question the **result screen** shows your score, percentage badge, and a contextual message.
6. **Restart** returns to the start view; changing language mid-quiz resets to question 1 in the new language.

### Scoring

| Score | Level |
|-------|-------|
| 0 – 5 | Warm up / إحماء / Départ |
| 6 – 10 | Good progress / تقدم جيد / Bon progrès |
| 11 – 15 | Excellent / ممتاز / Excellent |

### Result messages

| Percentage | Verdict |
|------------|---------|
| ≥ 80 % | Strong — Excellent |
| 50 – 79 % | Good progress |
| < 50 % | Keep practicing |

## Adding Questions

Open `script.js` and add an object to the relevant language array inside `questionsByLang`:

```js
{
  category: "CSS",          // topic label shown during quiz
  type: "Multiple choice",  // shown as a pill on the question card
  difficulty: "Hard",       // shown as a second pill
  question: "Your question text here?",
  answers: ["Option A", "Option B", "Option C", "Option D"],
  correct: 0                // zero-based index of the correct answer
}
```

Add the same question (translated) to the `ar` and `fr` arrays to keep all three languages in sync.

## Browser Support

Works in any modern browser (Chrome, Firefox, Safari, Edge). No polyfills needed.
