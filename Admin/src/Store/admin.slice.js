






import { createSlice } from "@reduxjs/toolkit";


const adminSlice = createSlice({
    name : "Admin",
    initialState : {
        name : "",
        email : "",
        phone : "",
        profilePic : "",
    },
    reducers : {
        setAdminDetails : (state , action) => {
            return action.payload
        }
    }
})


export const {setAdminDetails}  = adminSlice.actions
export default adminSlice.reducer