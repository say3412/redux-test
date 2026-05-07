import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice';
import userReduser from './userSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReduser,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

