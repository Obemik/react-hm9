import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearHistory } from '../store/historySlice';

const ConversionHistory = () => {
  const dispatch = useDispatch();
  const { conversions } = useSelector((state) => state.history);

  const formatDate = (timestamp) => {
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

  if (conversions.length === 0) {
    return (
      <div style={{ 
        maxWidth: '600px', 
        margin: '20px auto',
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '15px' }}>📊</div>
        <h3 style={{ color: '#666', marginBottom: '10px' }}>Історія конвертацій порожня</h3>
        <p style={{ color: '#999', fontSize: '14px' }}>
          Виконайте конвертацію, щоб побачити історію тут
        </p>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '20px auto',
      padding: '30px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h3 style={{ fontSize: '22px', color: '#333', margin: 0 }}>
          📊 Історія конвертацій
        </h3>
        <button
          onClick={() => dispatch(clearHistory())}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🗑️ Очистити
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {conversions.map((conversion, index) => (
          <div
            key={conversion.id}
            style={{
              padding: '15px',
              backgroundColor: index === 0 ? '#e7f3ff' : '#f8f9fa',
              borderRadius: '8px',
              border: `2px solid ${index === 0 ? '#007bff' : '#e0e0e0'}`,
              position: 'relative'
            }}
          >
            {index === 0 && (
              <div style={{
                position: 'absolute',
                top: '-10px',
                right: '15px',
                backgroundColor: '#28a745',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                Нова
              </div>
            )}
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px'
            }}>
              <div>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
                  {conversion.amount} UAH
                </span>
                <span style={{ margin: '0 10px', color: '#999' }}>→</span>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                  {conversion.result} {conversion.currency}
                </span>
              </div>
            </div>
            
            <div style={{ fontSize: '12px', color: '#666' }}>
              {formatDate(conversion.timestamp)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '15px',
        padding: '12px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#856404'
      }}>
        💡 Зберігається тільки останні 5 конвертацій
      </div>
    </div>
  );
};

export default ConversionHistory;