
# LEXORA 🧠 

**Intelligent Document-to-Database Converter with AI/NLP Parsing**

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://lexora-nine-liard.vercel.app)
[![React](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite)](https://vitejs.dev/)

**LEXORA** (also known as DocuBase) is a fast, client-side web application that transforms messy, unstructured text and documents into clean, structured databases. It automatically extracts action items, deadlines, and named entities using Natural Language Processing (NLP).

[**Live Demo**](https://lexora-nine-liard.vercel.app)

---

## ✨ Features

- **Smart NLP Extraction:** Uses the `compromise` NLP library to parse text blocks and intelligently identify tasks, people, organizations, and places.
- **Deadline Detection:** Automatically detects dates and deadlines from natural language (e.g., "due next Friday", "12/04/2024").
- **Interactive Data Table:** Extracted information is populated into a clean, editable data table where you can review and refine the output.
- **Export to CSV:** Easily export your cleaned, structured data into a CSV file using `PapaParse` for use in Excel, Notion, or any database system.
- **Fully Client-Side:** All parsing happens directly in your browser. No data is sent to external servers, ensuring complete privacy for sensitive documents.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite for lightning-fast HMR and building.
- **NLP Engine:** `compromise` (Client-side natural language processing).
- **Icons:** `lucide-react` for beautiful, consistent iconography.
- **Data Export:** `papaparse` for reliable CSV generation.

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Swastik-Pradhan/LEXORA.git
   cd LEXORA
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 🧠 How the NLP Parsing Works

LEXORA splits incoming unstructured text into semantic blocks (usually separated by double newlines). For each block, the `nlpParser.js` utility performs the following:

1. **Entity Recognition:** Scans for nouns classified as `#Person`, `#Organization`, or `#Place`.
2. **Date Extraction:** Uses a combination of regex heuristics and NLP `#Date` matching to find deadlines.
3. **Task Identification:** Looks for explicit task markers (like bullets or "TODO:") and identifies action-oriented verbs to classify the context as an "Action Item" or a general "Note".

## 📦 Build for Production

To build the app for production, run:

```bash
npm run build
```

The optimized static files will be generated in the `dist` folder, ready to be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
```

***
