import { configureStore } from "@reduxjs/toolkit";
import machineReducer from "../Slice/MachineSlice"

export const store = configureStore({
    reducer : {
        machines: machineReducer
    }
})