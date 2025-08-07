import { createSlice } from "@reduxjs/toolkit";

const monthSlice = createSlice({
    name: 'month',
    initialState: {
        monthlyTasks: []
    },
    reducers: {
        setMonthlyTasks: (state, action) => {
            state.monthlyTasks = action.payload
        }
    }
})

export const {setMonthlyTasks} = monthSlice.actions

export default monthSlice.reducer