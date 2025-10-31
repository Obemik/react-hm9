import { createSlice } from '@reduxjs/toolkit';

const historySlice = createSlice({
  name: 'history',
  initialState: {
    conversions: []
  },
  reducers: {
    addConversion: (state, action) => {
      const newConversion = {
        id: Date.now(),
        amount: action.payload.amount,
        currency: action.payload.currency,
        result: action.payload.result,
        timestamp: new Date().toISOString()
      };
      
      
      state.conversions = [newConversion, ...state.conversions].slice(0, 5);
    },
    clearHistory: (state) => {
      state.conversions = [];
    }
  }
});

export const { addConversion, clearHistory } = historySlice.actions;
export default historySlice.reducer;