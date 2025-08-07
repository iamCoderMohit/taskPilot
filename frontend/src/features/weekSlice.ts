import { createSlice } from "@reduxjs/toolkit";

const weekSlice = createSlice({
    name: "weektask",
    initialState: {
        weeklyTask: [],
        needsRefresh: false
    }, 
    reducers: {
        setWeeklyTask: (state, action) => {
            state.weeklyTask = action.payload
        },
        setNeedsRefresh: (state, action) => {
            state.needsRefresh = action.payload
        }
    }
})

export const {setWeeklyTask, setNeedsRefresh} = weekSlice.actions
export default weekSlice.reducer