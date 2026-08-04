# 🎓 Student-Registration-Form

A **dynamic student registration form** built entirely with vanilla JavaScript DOM manipulation — submit student details and see them added instantly to a live table.

## 🔗 Live Demo
[task-5-harshit-singh-student-form.netlify.app](https://task-5-harshit-singh-student-form.netlify.app/)

## ⚡ Functionality
- 📝 **Register Students** — enter name, college, and age, then hit Submit.
- 📊 **Live Table** — each submission instantly adds a new row to a table below the form.
- 🚫 **Validation** — empty fields are blocked from being submitted.
- ❌ **Delete Entries** — remove any student's row from the table with one click.
- 🧹 **Auto-Clear** — form fields reset automatically after each successful submission.

## 🛠️ Tech Stack
- **HTML** — minimal shell; the entire UI is generated via JavaScript
- **CSS** — clean, modern styling for the form and table
- **JavaScript** — DOM element creation, event handling, and dynamic table updates

## 📂 How It Works
1. `index.html` is just a shell that loads `app.js`.
2. `app.js` builds the entire form and table structure using `document.createElement()`, appends it to the page, and handles submit/delete logic entirely in JavaScript.
3. `styles.css` styles the form inputs, submit button, and table rows.

## 🚀 Getting Started
Clone the repo and open `index.html` in your browser — that's it!

```bash
git clone <repo-url>
cd Student-Registration-Form
open index.html
```
