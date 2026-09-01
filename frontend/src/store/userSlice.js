import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name : "User",
    initialState : {
        name : "",
        email : "",
        phone : "",
        profilePic : "",
    },
    reducers : {
        setUserDetails : (state , action) => {
            return action.payload
        }
    }
})


export const {setUserDetails}  = userSlice.actions
export default userSlice.reducer