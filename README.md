# Company Explorer Dashboard

A full-stack MERN (MongoDB, Express, React, Node.js) application for exploring, searching, and filtering company information. The application provides a responsive dashboard with company statistics, filtering options, and company detail cards.

## Live Features

- View all companies from MongoDB Atlas
- Search companies by name
- Filter companies by industry
- Filter companies by country
- Responsive dashboard layout
- Company statistics cards
- Modern UI built with Tailwind CSS
- REST API integration

## Screenshots

(Add project screenshots here)

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

## Project Structure

```text
company-explorer-dashboard/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/Kumar9425/company-explorer-dashboard.git
cd company-explorer-dashboard
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create `.env`

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

## API Endpoint

```http
GET /api/companies
```

## Future Enhancements

- Company Details Modal
- Pagination
- Sorting
- Charts & Analytics
- Authentication & Authorization
- Dark Mode

## Author

Kumaraswamy

GitHub:
https://github.com/Kumar9425
