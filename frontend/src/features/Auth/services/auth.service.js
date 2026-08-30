import axios from "axios"
import api from "../../../config/api"

export const sendRegisterData = async ({ name, email }) => {
    try {

        if (!name?.trim()) throw Error("Name is required")
        if (!email?.trim()) throw Error("Email is required")


        const res = await axios.post(api.sendRegisterOtp, { name, email })

        console.log(res, "this is response.....")
        if (res.data.success) {
            return { error: false, success: true, message: res?.data?.message }
        } else {
            return { error: true, success: false, message: res?.data?.message }
        }

    } catch (error) {
        return { error: true, success: false, message: error?.response?.data?.message || error?.message || "Unable to send otp" }
    }
}