
const base_url = "http://localhost:5050/api"


const api = {
    auth: {
        login: base_url + "/auth/admin/login",
        details: base_url + "/auth/admin/details",
        logout: base_url + "/auth/admin/logout",
        sendResetPasswordOtp: base_url + "/auth/admin/forgot-password",
        resetPassword: base_url + "/auth/admin/reset-password",
    },
    admin: {
        getAll: base_url + "/admin/all",
        create: base_url + "/admin/create",
        details: base_url + "/admin/details"
    },
    permissions: {
        getAll: base_url + "/admin/permissions/all",
        details: base_url + "/admin/permissions/details",
        createKey: base_url + "/admin/permissions/create",
        assingValuse: base_url + "/admin/permissions/assing-values",
        removeValues: base_url + "/admin/permissions/remove-values"
    }
}

export default api