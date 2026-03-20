import React, { useState, useEffect } from 'react';
import { Download, Save } from 'lucide-react';
import { exportToCSV, exportToJSON } from '../utils/exporter';

const EditableTable = ({ data, fileName }) => {
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    setTableData(data);
  }, [data]);

  const handleCellChange = (rowIndex, columnId, value) => {
    const newData = [...tableData];
    newData[rowIndex] = { ...newData[rowIndex], [columnId]: value };
    setTableData(newData);
  };

  const handleExportCSV = () => {
    exportToCSV(tableData, `${fileName.replace(/\.[^/.]+$/, "")}_extracted`);
  };

  const handleExportJSON = () => {
    exportToJSON(tableData, `${fileName.replace(/\.[^/.]+$/, "")}_extracted`);
  };

  if (!tableData || tableData.length === 0) {
    return null;
  }

  // Define columns based on the extracted structure
  const columns = [
    { id: 'task', label: 'Task / Item Description' },
    { id: 'deadline', label: 'Deadline' },
    { id: 'entities', label: 'Entities (Organizations, People)' },
    { id: 'context', label: 'Context / Category' }
  ];

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Extracted Database</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn-secondary" onClick={handleExportCSV}>
            <Download size={16} /> CSV
          </button>
          <button className="btn-secondary" onClick={handleExportJSON}>
            <Save size={16} /> JSON
          </button>
        </div>
      </div>
      
      <div className="table-container glass">
        <table>
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.id}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map(col => (
                  <td key={col.id}>
                    <input
                      className="editable-cell"
                      value={row[col.id] || ''}
                      onChange={(e) => handleCellChange(rowIndex, col.id, e.target.value)}
                      placeholder={`Enter ${col.label.toLowerCase()}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EditableTable;
