import api from "../../../config/api"
import Axios from "../../../config/axios"



export const handleLogin = async ({ email, password }) => {
    try {

        if (!email.trim()) throw new Error("Email is required")
        if (!password.trim()) throw new Error("Password is required")


        const res = await Axios.post(api.auth.login, { email, password })



        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message || "Login succesfully", admin: res?.data?.admin }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }



    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || error?.message || 'Unable to login' }
    }
}


export const getAdminDetails = async () => {
    try {
        const res = await Axios.get(api.auth.details)

        if (res?.data?.success) {
            return { error: false, success: true, message: res?.data?.message || "These are admin Details", admin: res?.data?.admin }
        } else {
            return { error: true, success: false, messag: res?.data?.message || "Unable to get details" }
        }
    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.messsage || "Unable to get details" }
    }
}


export const logOut = async () => {
    try {
        const res = await Axios.get(api.auth.logout)

        if (res?.data?.success) {
            return { error: false, success: true, message: "Logged Out succesfully" }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }
    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || error?.message || "Unable to logout" }
    }
}