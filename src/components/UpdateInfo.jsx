import React from 'react';
import { useSelector } from 'react-redux';

const UpdateInfo = () => {
  const { lastUpdate, loading } = useSelector((state) => state.currency);

  const formatLastUpdate = (timestamp) => {
    if (!timestamp) return 'Ніколи';
    
    const date = new Date(timestamp);
    return date.toLocaleString('uk-UA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '20px auto',
      padding: '15px',
      backgroundColor: loading ? '#fff3cd' : '#d4edda',
      borderRadius: '8px',
      textAlign: 'center',
      border: `2px solid ${loading ? '#ffc107' : '#28a745'}`
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <span style={{ fontSize: '20px' }}>
          {loading ? '🔄' : '✅'}
        </span>
        <div style={{ textAlign: 'left' }}>
          <div style={{ 
            fontWeight: 'bold', 
            color: loading ? '#856404' : '#155724',
            marginBottom: '4px'
          }}>
            {loading ? 'Оновлення курсів...' : 'Курси актуальні'}
          </div>
          <div style={{ fontSize: '13px', color: '#666' }}>
            Останнє оновлення: {formatLastUpdate(lastUpdate)}
          </div>
          <div style={{ fontSize: '11px', color: '#999', marginTop: '4px' }}>
            Автооновлення кожні 60 секунд
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateInfo;