import { configureStore } from "@reduxjs/toolkit";
import { StudentSliceReducer } from "../slices/studentSlice";

export const store = configureStore({
    reducer: {
        students: StudentSliceReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
