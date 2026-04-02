import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ScrapeState {
  data: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ScrapeState = {
  data: [],
  loading: false,
  error: null,
};

export const scrapeSlice = createSlice({
  name: 'scrape',
  initialState,
  reducers: {
    fetchScrapedDataStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchScrapedDataSuccess(state, action: PayloadAction<any[]>) {
      state.loading = false;
      state.data = action.payload;
    },
    fetchScrapedDataFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchScrapedDataStart, fetchScrapedDataSuccess, fetchScrapedDataFailure } = scrapeSlice.actions;
export const scrapeReducer = scrapeSlice.reducer;
