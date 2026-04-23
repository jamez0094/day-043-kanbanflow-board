# KanbanFlow Board

KanbanFlow Board is a minimalist Kanban-style task management application designed to help you organize your work and track progress with ease. Featuring a clean, intuitive interface built with React and Tailwind CSS, tasks can be managed across multiple customizable columns through seamless drag-and-drop functionality. The backend is powered by Node.js and Express, using a simple file-based database for persistence.

## Features

*   **Intuitive Drag-and-Drop:** Easily move tasks (cards) between columns or reorder them within the same column.
*   **Customizable Columns:** Create, rename, and manage your workflow stages.
*   **Task Cards:** Add new tasks with titles and descriptions.
*   **Persistence:** All changes are saved and loaded from a local JSON file, ensuring your board state is preserved.
*   **Responsive Design:** Enjoy a consistent experience across different device sizes.

## Tech Stack

*   **Frontend:** React.js, Tailwind CSS, `react-beautiful-dnd`
*   **Backend:** Node.js, Express.js, `lowdb` (for file-based persistence)

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed on your system.

*   [Node.js](https://nodejs.org/)
*   npm (comes with Node.js)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd kanban-flow
    ```

2.  **Install Frontend Dependencies:**
    Navigate to the project root and install the client-side packages:
    ```bash
    npm install
    # or yarn install
    ```

3.  **Install Backend Dependencies:**
    Navigate to the `server` directory and install its packages:
    ```bash
    cd server
    npm install
    # or yarn install
    cd ..
    ```

### Running the Application

1.  **Start the Backend Server:**
    Open a new terminal, navigate to the `server` directory, and start the backend:
    ```bash
    cd server
    npm start
    # or yarn start
    ```
    The server will run on `http://localhost:5000`.

2.  **Start the Frontend Development Server:**
    Open another new terminal, navigate to the project root directory (where `package.json` for the client is), and start the React app:
    ```bash
    npm start
    # or yarn start
    ```
    The frontend application will open in your browser at `http://localhost:3000`.

## Project Structure

```
kanban-flow/
├── public/
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── Column.jsx
│   │   ├── Card.jsx
│   │   └── AddItemForm.jsx
│   └── api/
│       └── kanbanApi.js
├── server/
│   ├── index.js
│   └── db.json
├── package.json (frontend)
├── server/package.json (backend)
├── tailwind.config.js
├── postcss.config.js
└── README.md
```