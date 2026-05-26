

## How to run the project locally

1. First clone the repo:

inside the bash write

git clone https://github.com/Tooba-27/pomodoro-timer.git


2. Go inside the project folder:

```bash
cd pomodoro-timer
```

3. Install the required packages:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Now open the link shown in the terminal (usually something like):

```
http://localhost:5173
```

That’s it — the app should be running locally.

---

## Requirements

* Node.js should be installed
* npm comes with Node.js

## 2. Stack & design choices

### Why this stack (React + Vite):

I chose React with Vite because the application depends heavily on dynamic state changes such as countdown updates, switching between focus and break modes, pausing, and maintaining session history. React makes it easier to manage these UI state transitions in a structured way using `useState` and `useEffect`, while Vite provides a fast development environment.

### Design decision 1:

I made the timer the central and largest element on the screen (occupying most of the visual focus). This is because the primary purpose of the app is time tracking, so the user should be able to read the remaining time instantly without distractions.


---

## 3. Responsive & accessibility

### Responsive behavior:

* On a 360px mobile screen:

  * Layout stacks vertically
  * Buttons become full width
  * Timer font size reduces for better fit
* On a 1440px laptop screen:

  * Content stays centered with max-width
  * Timer remains large and readable
  * Spacing increases for better aesthetics

### Accessibility consideration handled:

I ensured high contrast between text and background colors so the timer and buttons remain readable for users with visual limitations.

### Accessibility skipped:

I did not implement full keyboard navigation shortcuts (like spacebar to pause/start). This was skipped due to time constraints, but it would improve usability for power users and accessibility compliance.



## 4. AI usage

I used ChatGPT for multiple parts of the project:

* Generating initial React structure for the Pomodoro timer
* Helping design the timer logic for focus/break switching
* Assisting with CSS layout and responsive design ideas
* Creating README and project structure guidance

### Modification made to AI output:

The AI initially provided a simpler layout where buttons were arranged in a single row even on mobile screens. I changed this by adding responsive CSS media queries so that buttons stack vertically on smaller screens. This was done to improve usability on narrow devices and prevent layout compression.

I also improved reusabilty of buttons..as in the begining the componens were not separated



## 5. Honest gap

One part of the project that is not fully polished is the design thinking. I used simple buttons with no animations that are feeling static.
