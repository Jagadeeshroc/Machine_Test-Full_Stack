# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 💻 User Management System - Frontend (React + Vite)

This is a modern, responsive **React** application built with **Vite** and **Tailwind CSS**. It serves as the client-side interface for the User Management System, featuring real-time status updates, role-based dashboards, and secure authentication.

## ✨ Features

* **Authentication:** Secure Login and Registration forms with validation.
* **Real-Time Updates:** Users' online/offline status updates instantly without refreshing (via **Socket.io**).
* **Role-Based UI:**
    * **Admin:** Can view all users, see pagination, and delete any account.
    * **User:** Can view their own profile and delete only their own account.
* **Dynamic Forms:** Registration form adapts based on Role selection (e.g., asking for Secret Key).
* **Image Preview:** Visual feedback when uploading profile avatars.
* **Responsive Design:** Fully mobile-friendly UI using Tailwind CSS gradients and layouts.

---

## 🛠️ Tech Stack

* **Framework:** React.js (Vite)
* **Styling:** Tailwind CSS
* **HTTP Client:** Axios
* **Real-time:** Socket.io Client
* **Routing:** React Router DOM v6

---

## 📂 Folder Structure

```text
frontend/
│
├── public/                   # Static assets
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx     # Main hub (User list, Real-time status)
│   │   ├── Login.jsx         # Sign in page
│   │   ├── Register.jsx      # Sign up page (with Role logic)
│   │   └── StartPage.jsx     # Landing page
│   │
│   ├── App.jsx               # Route definitions
│   ├── index.css             # Tailwind imports & Global styles
│   └── main.jsx              # Entry point
│
├── index.html                # HTML Template
├── package.json              # Dependencies
└── vite.config.js            # Vite Configuration