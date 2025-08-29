import { configureStore } from "@reduxjs/toolkit";
import timeEntriesReducer from "./timeEntriesSlice";

export const store = configureStore({
  reducer: {
    timeEntries: timeEntriesReducer,
  },
});
