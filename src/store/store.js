import { configureStore } from '@reduxjs/toolkit';
import currencyReducer from './currencySlice';
import historyReducer from './historySlice';

export const store = configureStore({
  reducer: {
    currency: currencyReducer,
    history: historyReducer
  }
});