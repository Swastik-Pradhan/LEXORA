import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

const Uploader = ({ onFileParsed }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target.result;
      
      // Simulate processing time for UX
      setTimeout(() => {
        onFileParsed(text, selectedFile.name);
        setIsProcessing(false);
      }, 800);
    };

    if (selectedFile.type === "application/json" || selectedFile.type === "text/plain" || selectedFile.name.endsWith('.md')) {
      reader.readAsText(selectedFile);
    } else {
      alert("Please upload a .txt, .md, or .json file.");
      setIsProcessing(false);
      setFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="glass" style={{ padding: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
      {!file ? (
        <div 
          style={{
            border: `2px dashed ${isDragging ? 'var(--accent-hover)' : 'var(--border-color)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '3rem 1rem',
            transition: 'all 0.3s ease',
            backgroundColor: isDragging ? 'rgba(47, 129, 247, 0.05)' : 'transparent',
            cursor: 'pointer'
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <UploadCloud 
            size={48} 
            color={isDragging ? 'var(--accent-hover)' : 'var(--text-secondary)'} 
            style={{ marginBottom: '1rem', transition: 'color 0.3s' }} 
          />
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>
            {isDragging ? 'Drop file to process' : 'Click or Drag & Drop document here'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Supports .txt, .md, .json
          </p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleChange} 
            style={{ display: 'none' }} 
            accept=".txt,.md,.json"
          />
        </div>
      ) : (
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
             <FileText size={64} color="var(--accent-color)" />
             <button 
               onClick={clearFile}
               style={{
                 position: 'absolute',
                 top: -10,
                 right: -10,
                 background: 'var(--bg-secondary)',
                 border: '1px solid var(--border-color)',
                 borderRadius: '50%',
                 width: '28px',
                 height: '28px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 color: 'var(--text-secondary)'
               }}
             >
               <X size={16} />
             </button>
          </div>
          <h4 style={{ marginTop: '1rem' }}>{file.name}</h4>
          {isProcessing ? (
            <div style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
              Parsing NLP structure...
            </div>
          ) : (
            <div style={{ marginTop: '1rem', color: 'var(--success-color)', fontWeight: '500' }}>
              Parsing Complete
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Uploader;
