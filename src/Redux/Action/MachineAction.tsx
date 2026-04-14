import axios from "axios";
import { fetchMachineError, fetchMachineLoading, fetchMachineSuccess } from "../Slice/MachineSlice";
import { BASE_URL } from "../API/Api";

export const fetchMachines = () => async (dispatch: any) => {
    dispatch(fetchMachineLoading())
    try{
        const res = await axios.get(BASE_URL)
        console.log(BASE_URL)
        dispatch(fetchMachineSuccess(res.data))
    }catch (error: any) {
        dispatch(fetchMachineError(error.message))
    }
}