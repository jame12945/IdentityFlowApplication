import { configureStore, createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    savedPin: "123456",
  },
  reducers: {
    setSavedPin: (state, action) => {
      state.savedPin = action.payload;
    },
  },
});

export const { setSavedPin } = authSlice.actions;
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});
export default authSlice.reducer;
