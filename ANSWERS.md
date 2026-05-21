# ANSWERS

## 1. How to run

1. Download the repository
2. Open the project folder
3. Double click `index.html`

No installation is required.

---

## 2. Stack choice

I selected HTML, CSS, and JavaScript because this task is small and does not require a backend framework.

This stack is simple, lightweight, and easy to run on any machine with a browser.

A worse choice would be a heavy backend framework like Django or Spring Boot because it would increase setup complexity for a simple CRUD application.

---

## 3. One real edge case

Edge Case:
Preventing empty tasks from being added.

File:
`script.js`

Line:
Inside `addTask()`:

```javascript
if (text === "") {
    alert("Task cannot be empty");
    return;
}