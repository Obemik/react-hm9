import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchRates = createAsyncThunk(
  'currency/fetchRates',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/UAH');
      
      if (!response.ok) {
        throw new Error('Не вдалося отримати курси валют');
      }
      
      const data = await response.json();
      return {
        rates: data.rates,
        lastUpdate: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const currencySlice = createSlice({
  name: 'currency',
  initialState: {
    rates: {},
    selectedCurrencies: ['USD', 'EUR', 'GBP'],
    amount: 100,
    lastUpdate: null,
    loading: false,
    error: null
  },
  reducers: {
    setAmount: (state, action) => {
      state.amount = action.payload;
    },
    toggleCurrency: (state, action) => {
      const currency = action.payload;
      if (state.selectedCurrencies.includes(currency)) {
        state.selectedCurrencies = state.selectedCurrencies.filter(c => c !== currency);
      } else {
        state.selectedCurrencies.push(currency);
      }
    },
    setSelectedCurrencies: (state, action) => {
      state.selectedCurrencies = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRates.fulfilled, (state, action) => {
        state.loading = false;
        state.rates = action.payload.rates;
        state.lastUpdate = action.payload.lastUpdate;
      })
      .addCase(fetchRates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setAmount, toggleCurrency, setSelectedCurrencies } = currencySlice.actions;
export default currencySlice.reducer;