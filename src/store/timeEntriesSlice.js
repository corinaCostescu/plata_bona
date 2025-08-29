import { createSlice } from "@reduxjs/toolkit";

const timeEntriesSlice = createSlice({
    name: "timeEntries",
    initialState: {
      entries: []
    },
    reducers: {
      addEntry: (state, action) => {
        state.entries.push(action.payload); // { date, timeSpan: {hours, minutes}, payment }
      },
      clearEntries: (state) => {
        state.entries = [];
      }
    }
  });


export const { addEntry, clearEntries } = timeEntriesSlice.actions;
export default timeEntriesSlice.reducer;