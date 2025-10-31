import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRates, setAmount } from '../store/currencySlice';
import { addConversion } from '../store/historySlice';

const CurrencyConverter = () => {
  const dispatch = useDispatch();
  const { rates, amount, selectedCurrencies, loading, error } = useSelector(
    (state) => state.currency
  );

  useEffect(() => {
    dispatch(fetchRates());

    const interval = setInterval(() => {
      dispatch(fetchRates());
    }, 60000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleAmountChange = (e) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= 0) {
      dispatch(setAmount(value));
    } else if (e.target.value === '') {
      dispatch(setAmount(0));
    }
  };

  const handleConvert = (currency) => {
    if (rates[currency]) {
      const result = amount * rates[currency];
      dispatch(addConversion({
        amount,
        currency,
        result: result.toFixed(2)
      }));
    }
  };

  if (loading && Object.keys(rates).length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <p style={{ fontSize: '18px', color: '#666' }}>Завантаження курсів валют...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px',
        maxWidth: '500px',
        margin: '0 auto'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>❌</div>
        <h3 style={{ color: '#dc3545', marginBottom: '15px' }}>Помилка завантаження</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
        <button
          onClick={() => dispatch(fetchRates())}
          style={{
            padding: '12px 24px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🔄 Спробувати ще раз
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '0 auto',
      padding: '30px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ 
        fontSize: '28px', 
        marginBottom: '25px',
        color: '#333',
        textAlign: 'center'
      }}>
        💱 Конвертер валют
      </h2>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '10px',
          fontWeight: 'bold',
          color: '#555'
        }}>
          Сума в гривнях (UAH):
        </label>
        <input
          type="number"
          value={amount}
          onChange={handleAmountChange}
          min="0"
          step="0.01"
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '24px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            boxSizing: 'border-box',
            fontWeight: 'bold'
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '18px', 
          marginBottom: '15px',
          color: '#555'
        }}>
          Результат конвертації:
        </h3>
        
        {selectedCurrencies.length === 0 ? (
          <p style={{ color: '#999', fontStyle: 'italic' }}>
            Оберіть хоча б одну валюту нижче
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {selectedCurrencies.map(currency => {
              const rate = rates[currency];
              const result = rate ? (amount * rate).toFixed(2) : 'N/A';
              
              return (
                <div
                  key={currency}
                  style={{
                    padding: '15px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    border: '2px solid #e0e0e0'
                  }}
                >
                  <div>
                    <span style={{ 
                      fontSize: '18px', 
                      fontWeight: 'bold',
                      color: '#007bff'
                    }}>
                      {currency}
                    </span>
                    <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>
                      Курс: 1 UAH = {rate ? rate.toFixed(4) : 'N/A'} {currency}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
                      {result}
                    </div>
                    <button
                      onClick={() => handleConvert(currency)}
                      style={{
                        marginTop: '8px',
                        padding: '6px 12px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Зберегти в історію
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;