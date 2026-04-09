# 🗓️ Interactive Calendar

A simple and modern calendar application where users can select date ranges and add notes. The design is inspired by a real wall calendar and fits entirely within the screen.

---

## ✨ Features

* 📅 **Select Date Range**
  Click and drag to select multiple dates.

* 📝 **Add Notes**
  Write notes for selected dates.

* 📂 **Notes Drawer**
  View all saved notes in a side panel.
  Clicking a note highlights its dates on the calendar.

* 💾 **Data Persistence**
  Notes are saved in the browser using localStorage.

* 🎉 **Special Days**
  Small dots indicate events or holidays with tooltips.

* 📊 **Range Info**
  Shows number of days and weekends in the selected range.

* 🖥️ **No Scroll Layout**
  Everything fits on one screen like a real calendar.

* 📱 **Responsive Design**
  Works on desktop and mobile devices.

---

## 💡 Design Choices

* The layout is fixed to match a real wall calendar.
* Notes are placed in a drawer to keep the UI clean.
* No backend is used — everything works on the frontend.

---

## 🛠️ Tech Stack

* React
* TypeScript
* Tailwind CSS
* Vite

---

## 🚀 How to Run Locally

```bash
git clone https://github.com/Molly-Varshney/premium-interactive-calendar
cd premium-interactive-calendar
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🌐 Live Demo

https://premium-interactive-calendar.vercel.app/

---

## 📁 Project Structure

* `CalendarContainer.tsx` – Main layout
* `CalendarGrid.tsx` – Calendar logic
* `NotesSidebar.tsx` – Notes and storage

---

## 👩‍💻 Author

Molly Varshney

If you have suggestions, feel free to open an issue or pull request.
