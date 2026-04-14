import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    machineData: {
        data: null,
        loading: false,
        error: null
    } 
}

const machineSlice = createSlice({
    name: "machines",
    initialState,
    reducers: {
        fetchMachineLoading (state) {
            state.machineData.loading = true,
            state.machineData.error = null
        },
        fetchMachineSuccess (state, action) {
            state.machineData.loading = false,
            state.machineData.data = action.payload
        },
        fetchMachineError (state, action) {
            state.machineData.loading = false,
            state.machineData.error = action.payload
        }
    }
})

export const { fetchMachineLoading, fetchMachineSuccess, fetchMachineError} = machineSlice.actions;
export default machineSlice.reducer;