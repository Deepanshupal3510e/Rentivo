
import App from "../App";
import UserAuth from "../features/Auth/components/UserAuth";
import Authguard from "../features/Auth/pages/Authguard";
import Login from "../features/Auth/pages/Login";
import Register from "../features/Auth/pages/Register";
import Home from "../features/Home/Home";
import { createBrowserRouter } from "react-router-dom"




const routes = createBrowserRouter([
    {
        path: "",
        element: <UserAuth> <App /> </UserAuth>,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "auth",
                element: <Authguard />,
                children: [
                    {
                        index: true,
                        path: "login",
                        element: <Login />
                    },
                    {
                        path: "register",
                        element: <Register />
                    }
                ]
            }
        ]
    }
])


export default routes