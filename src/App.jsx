import React, { useState } from 'react';
import Uploader from './components/Uploader';
import EditableTable from './components/EditableTable';
import { extractDataFromText } from './utils/nlpParser';
import { Database } from 'lucide-react';

function App() {
  const [extractedData, setExtractedData] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);

  const handleFileParsed = (text, fileName) => {
    setCurrentFile(fileName);
    // Parse the unstructured text and turn it into structured objects
    const data = extractDataFromText(text);
    setExtractedData(data);
  };

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
          <Database size={40} color="var(--accent-color)" />
          <h1>DocuBase</h1>
        </div>
        <p className="subtitle">
          Intelligent Document-to-Database Converter with AI/NLP Parsing
        </p>
      </header>

      <main style={{ flex: 1 }}>
        <Uploader onFileParsed={handleFileParsed} />

        {extractedData.length > 0 && currentFile && (
          <EditableTable data={extractedData} fileName={currentFile} />
        )}
      </main>

      <footer style={{ marginTop: 'auto', textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <p>Built with React, Vite & Compromise NLP</p>
      </footer>
    </div>
  );
}

export default App;
