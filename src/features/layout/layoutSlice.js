import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isSidebarOpen: typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
};

export const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.isSidebarOpen = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarOpen } = layoutSlice.actions;

export default layoutSlice.reducer;
