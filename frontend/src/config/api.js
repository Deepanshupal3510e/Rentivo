const base_url = import.meta.env.VITE_BACKEND_URL

const api = {
    auth: {
        sendRegisterOtp: base_url + "/auth/user/verify-email",
        register: base_url + "/auth/user/register",
        login: base_url + "/auth/user/login",
        logout: base_url + "/auth/user/logout",
        details: base_url + "/auth/user/details",
        google: base_url + "/auth/user/google",
        forgotPassword: base_url + "/auth/user/forgot-password",
        resetPassword: base_url + "/auth/user/reset-password"
    }
}



export default api