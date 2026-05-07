import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: { name: "Name" },
  reducers: {
    chagename: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
  },
});

export const { chagename } = userSlice.actions;
export default userSlice.reducer;
