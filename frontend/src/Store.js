import { configureStore } from "@reduxjs/toolkit";
import durationReducer from "./features/durationSlice"; // ✅ correct path
import dateRangeReducer from './features/dateRangeSlice';


export const store = configureStore({
  reducer: {
    duration: durationReducer,
    dateRange: dateRangeReducer,
  }
});