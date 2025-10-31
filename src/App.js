import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import CurrencyConverter from './components/CurrencyConverter';
import CurrencySelector from './components/CurrencySelector';
import ConversionHistory from './components/ConversionHistory';
import UpdateInfo from './components/UpdateInfo';

function App() {
  return (
    <Provider store={store}>
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#f0f2f5',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto'
        }}>
          <h1 style={{ 
            textAlign: 'center', 
            fontSize: '42px',
            color: '#333',
            marginBottom: '10px'
          }}>
            💱 Конвертер Валют
          </h1>
          <p style={{ 
            textAlign: 'center', 
            color: '#666',
            fontSize: '16px',
            marginBottom: '30px'
          }}>
            Конвертуйте гривні в інші валюти за актуальним курсом
          </p>

          <UpdateInfo />
          <CurrencyConverter />
          <CurrencySelector />
          <ConversionHistory />

          <div style={{ 
            textAlign: 'center', 
            marginTop: '40px',
            padding: '20px',
            color: '#999',
            fontSize: '14px'
          }}>
          </div>
        </div>
      </div>
    </Provider>
  );
}

export default App;