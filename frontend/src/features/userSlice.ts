import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        userInfo: [],
        isLoggedin: false
    },
    reducers: {
        setUserInfo: (state, action) => {
            state.userInfo = action.payload
        },
        setIsLoggedin: (state, action) => {
            state.isLoggedin = action.payload
        }
    }
})

export const {setUserInfo, setIsLoggedin} = userSlice.actions
export default userSlice.reducer
