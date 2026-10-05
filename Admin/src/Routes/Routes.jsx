
import { createBrowserRouter } from "react-router-dom"
import App from "../App"
import Login from "../Features/auth/Pages/Login"
import AdminAuth from "../Features/auth/Pages/AdminAuth"
import Dashboard from "../Features/Dashboard/Dashboard"
import Auth from "../Features/auth/Auth"
import ProtectAuth from "../Features/auth/Pages/ProtectAuth"
import ForgotPassword from "../Features/auth/Pages/ForgotPassword"
import Admins from "../Features/Dashboard/Pages/Admins/Admins"
import CreateAdmin from "../Features/Dashboard/Pages/Admins/CreateAdmin"
import ViewAdminDetails from "../Features/Dashboard/Pages/Admins/ViewAdminDetails"
import Page from "../Features/Dashboard/Pages/Permissions/Page"
import Permission from "../Features/Dashboard/Pages/Permissions/Permission"
import CreatePermission from "../Features/Dashboard/Pages/Permissions/CreatePermission"
import PermissionDetails from "../Features/Dashboard/Pages/Permissions/PermissionDetails"

const Routes = createBrowserRouter([{
    path: "/",
    element: <AdminAuth><App /></AdminAuth>,
    children: [
        {
            path: "",
            element: <ProtectAuth> <Auth /></ProtectAuth>,
            children: [
                {
                    index: true,
                    element: <Login />
                },
                {
                    path: "forgot-password",
                    element: <ForgotPassword />
                },
            ]
        },
        {
            path: "dashboard",
            element: <Dashboard />,
            children: [
                {
                    index: true,
                    element: <Admins />
                },
                {
                    path: "create-admin",
                    element: <CreateAdmin />
                },
                {
                    path: "admin-details",
                    element: <ViewAdminDetails />
                },
                {
                    path: "permissions",
                    element: <Page />,
                    children: [
                        {
                            index: true,
                            element: <Permission />
                        },
                        {
                            path: "create",
                            element: <CreatePermission />
                        },
                        {
                            path: "details",
                            element: <PermissionDetails />
                        }
                    ]
                }
            ]
        }
    ]
}])


export default Routes