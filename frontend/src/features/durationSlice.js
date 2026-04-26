import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedDuration: "12 month",
};

const durationSlice = createSlice({
  name: "duration",
  initialState,
  reducers: {
    setDuration: (state, action) => {
      state.selectedDuration = action.payload;
    },
    clearDuration: (state) => {
      state.selectedDuration = null;
    },
  },
});

export const { setDuration, clearDuration } = durationSlice.actions;
export default durationSlice.reducer;