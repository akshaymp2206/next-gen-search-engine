# NovaSearch 🔍

A full-stack web search engine built using React, Node.js, Express.js, and PostgreSQL.

## About the Project

NovaSearch allows users to crawl web pages, extract useful information, store it in a PostgreSQL database, and search indexed content through a React interface.

## Features

- Website crawling using Axios and Cheerio
- Extraction of page titles, headings, and content
- PostgreSQL database integration
- Full-text keyword search
- Search result ranking using `ts_rank`
- REST APIs for crawling and searching
- Responsive React frontend

## Tech Stack

**Frontend:** React.js, Vite, CSS

**Backend:** Node.js, Express.js

**Database:** PostgreSQL

**Web Crawling:** Axios, Cheerio

**Version Control:** Git, GitHub

## Project Structure

```text
next-gen-search-engine/
├── client/          # React frontend
├── server/          # Express backend and crawler
├── database/        # Database schema
├── .gitignore
└── README.md
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/akshaymp2206/NovaSearch.git
cd NovaSearch
```

### 2. Set up PostgreSQL

Create a PostgreSQL database named `novasearch` and run the SQL schema in the `database` folder.

### 3. Start the backend

```bash
cd server
npm install
```

Create a `.env` file inside `server`:

```env
PORT=5000
DB_PASSWORD=your_postgresql_password
```

Then run:

```bash
npm run dev
```

### 4. Start the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173/`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/crawl` | Crawl and save a web page |
| GET | `/api/search?q=python` | Search indexed pages |

## Future Improvements

- Automatic multi-page crawling
- Semantic search using embeddings
- AI-powered answers using RAG
- Improved search ranking
- Docker deployment

## Author

**Akshay M P**

GitHub: https://github.com/akshaymp2206

---

NovaSearch — Search beyond the ordinary.