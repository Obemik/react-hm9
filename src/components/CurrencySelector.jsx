import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCurrency } from '../store/currencySlice';

const CurrencySelector = () => {
  const dispatch = useDispatch();
  const { selectedCurrencies, rates } = useSelector((state) => state.currency);

  const availableCurrencies = [
    { code: 'USD', name: 'Долар США', flag: '🇺🇸' },
    { code: 'EUR', name: 'Євро', flag: '🇪🇺' },
    { code: 'GBP', name: 'Фунт стерлінгів', flag: '🇬🇧' },
    { code: 'PLN', name: 'Польський злотий', flag: '🇵🇱' },
    { code: 'JPY', name: 'Японська єна', flag: '🇯🇵' },
    { code: 'CHF', name: 'Швейцарський франк', flag: '🇨🇭' },
    { code: 'CAD', name: 'Канадський долар', flag: '🇨🇦' },
    { code: 'AUD', name: 'Австралійський долар', flag: '🇦🇺' }
  ];

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '20px auto',
      padding: '30px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ 
        fontSize: '22px', 
        marginBottom: '20px',
        color: '#333'
      }}>
        🌍 Оберіть валюти для конвертації
      </h3>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '12px'
      }}>
        {availableCurrencies.map(currency => {
          const isSelected = selectedCurrencies.includes(currency.code);
          const rate = rates[currency.code];
          
          return (
            <label
              key={currency.code}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px',
                backgroundColor: isSelected ? '#e7f3ff' : '#f8f9fa',
                border: `2px solid ${isSelected ? '#007bff' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = '#f0f0f0';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = '#f8f9fa';
                }
              }}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => dispatch(toggleCurrency(currency.code))}
                style={{
                  marginRight: '12px',
                  width: '18px',
                  height: '18px',
                  cursor: 'pointer'
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '24px' }}>{currency.flag}</span>
                  <span style={{ 
                    fontWeight: 'bold', 
                    color: isSelected ? '#007bff' : '#333'
                  }}>
                    {currency.code}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                  {currency.name}
                </div>
                {rate && (
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>
                    1 UAH = {rate.toFixed(4)}
                  </div>
                )}
              </div>
            </label>
          );
        })}
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#666' }}>
          Обрано валют: <strong>{selectedCurrencies.length}</strong>
        </p>
      </div>
    </div>
  );
};

export default CurrencySelector;