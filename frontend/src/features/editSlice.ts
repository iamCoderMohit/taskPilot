import { createSlice } from "@reduxjs/toolkit";

const editSlice = createSlice({
    name: "edit",
    initialState: {
        fetchIndividual: false
    },
    reducers: {
        setFetchIndivdual: (state, action) => {
            state.fetchIndividual = action.payload
        }
    }
})

export const {setFetchIndivdual} = editSlice.actions
export default editSlice.reducer