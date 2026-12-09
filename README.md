# Profession Management System

A responsive employee management web application built using HTML, CSS, and Vanilla JavaScript. It allows users to add, view, and delete employee records with persistent data storage using Local Storage.

## 🚀 Live Demo

[View Live Project](https://profession-management-system-ucya.netlify.app/)

## ✨ Features

- Add employees with name, profession, and age.
- Automatically generate unique employee IDs.
- Validate required input fields.
- Display error and success messages.
- Dynamically render employee records.
- Delete individual employees.
- Persist employee data using Local Storage.
- Maintain unique IDs across page reloads.
- Responsive design for different screen sizes.
- Clean and minimal dark-themed interface.

## 🛠️ Technologies Used

- **HTML5** — Webpage structure
- **CSS3** — Styling and responsive design
- **JavaScript (ES6+)** — Application logic and DOM manipulation
- **Local Storage** — Client-side data persistence
- **Netlify** — Deployment

## 📁 Project Structure

```text
Profession-Management-System/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How It Works

1. Enter the employee's name, profession, and age.
2. Click the **Add User** button.
3. The application validates the input fields.
4. A new employee object is created with a unique ID.
5. The employee is added to an array and saved to Local Storage.
6. The employee list is dynamically rendered.
7. Click the **Delete** button to remove an employee.

Previously saved employee records are automatically restored when the page is reloaded.

## 📦 Employee Data Structure

```javascript
[
    {
        id: 1,
        name: "Jack",
        profession: "Developer",
        age: 20
    },
    {
        id: 2,
        name: "John",
        profession: "Admin",
        age: 28
    }
]
```

## 🧠 Key Concepts Implemented

- DOM Manipulation
- Dynamic Element Creation
- Event Handling and Callbacks
- Closures
- Form Validation
- Arrays and Objects
- Array Methods (`map`, `push`, `findIndex`, `splice`)
- Local Storage API
- JSON Serialization and Deserialization
- State-Driven UI Rendering
- CSS Flexbox and Media Queries

## 💻 Run Locally

1. Clone or download the repository.
2. Open the project folder.
3. Open `index.html` using Live Server or another local web server.

No additional dependencies are required.

## 🔮 Future Enhancements

- Edit employee records.
- Search and filter employees.
- Sort employees by name, profession, or age.
- Display the total employee count.
- Backend and database integration.

## 👨‍💻 Author

**Siman Raj**

Developed as part of the AccioJob Full Stack MERN Development Program.

---

⭐ If you find this project useful, consider giving the repository a star.
