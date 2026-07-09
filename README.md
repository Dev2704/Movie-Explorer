# 🎬 Movie Explorer

A modern movie search application built with **React** and the **OMDb API**.

Search for movies, browse results, and save your favorite movies. Favorites are stored locally, so they remain even after refreshing the page.

---

## ✨ Features

- 🔍 Search movies by title
- ❤️ Add and remove favorite movies
- 💾 Favorites persist using Local Storage
- ⏳ Loading indicator while fetching data
- ❌ Error handling for invalid searches
- ⌨️ Press **Enter** to search
- 🧩 Built using reusable React components
- 🔐 API key secured using environment variables

---

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS3
- OMDb API

---

## 📸 Screenshots

### Home Page

![Home](./screenshots/home.png)

### Search Results

![Search Results](./screenshots/search-results.png)

### Favorites

![Favorites](./screenshots/favorites.png)

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/your-username/movie-explorer.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file in the project root

```env
VITE_OMDB_API_KEY=your_api_key_here
```

Run the development server

```bash
npm run dev
```

---

## 📂 Project Structure

```
src/
│
├── components/
│   └── MovieCard.jsx
│
├── App.jsx
├── App.css
└── main.jsx
```

---

## 🎯 Future Improvements

- 🎬 Movie Details page
- 🌙 Dark Mode
- 🌐 React Router
- ⭐ IMDb ratings
- 🎭 Genre filters
- 📱 Better mobile responsiveness

---

## 👨‍💻 Author

Developed by **Dev** ❤️
