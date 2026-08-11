# To-Do List 2026 📝

A simple, clean to-do list app built with vanilla HTML, CSS, and JavaScript. Add tasks, mark them as completed, and delete them when you're done — all with a responsive design that works on mobile too.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as completed (click the task text to toggle a strikethrough)
- 🗑️ Delete tasks
- 📱 Responsive layout (mobile-friendly at 768px and below)
- 🎨 Custom background images and styled UI


## Project Structure

```
├── index.html      # Main HTML structure
├── style.css        # Styling and responsive design
├── java.js           # App logic (add, complete, delete tasks)
└── image/
    ├── background-todolist.png
    └── update.png
```

## Tech Stack

- **HTML5** — structure
- **CSS3** — styling, flexbox layout, media queries
- **JavaScript (Vanilla)** — DOM manipulation, event handling

## Getting Started

### Prerequisites

Just a web browser — no build tools or dependencies required.

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Navigate into the project folder
   ```bash
   cd your-repo-name
   ```
3. Open `index.html` in your browser (or use a tool like the VS Code "Live Server" extension)

## How It Works

- Type a task into the input field and click **Add** (or the button) to add it to the list.
- Click on a task's text to mark it as completed (adds a strikethrough).
- Click **Delete** next to a task to remove it from the list.

> Note: Tasks are not currently saved between page reloads, since there's no local storage or backend connected yet.

## Possible Improvements

- [ ] Save tasks with `localStorage` so they persist on refresh
- [ ] Add due dates or priority levels
- [ ] Add an "Edit task" feature
- [ ] Filter tasks (All / Active / Completed)
- [ ] Press "Enter" to add a task, not just clicking the button

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

*(Victor Cardoso / https://github.com/v1ctorx)*
