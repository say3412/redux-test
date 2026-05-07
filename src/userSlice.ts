import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

type UserState = {
  name: string;
}

const initialState: UserState = { name: "Shua L Jo" };

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    changeName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    }
  }
})

export const {changeName} = userSlice.actions;
export default userSlice.reducer;