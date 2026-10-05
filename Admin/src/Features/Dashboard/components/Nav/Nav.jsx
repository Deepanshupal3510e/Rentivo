
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import logo from "../../../../assets/logos/nav_logo.png";
import { toast } from "sonner";
import { logOut } from "../../../auth/services/auth.service";
import { LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { setAdminDetails } from "../../../../Store/admin.slice";

const Nav = () => {
    const admin = useSelector((state) => state.admin);

    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()


    const handleLogOut = async () => {
        try {
            setLoading(true)
            const res = await logOut()

            if (res?.error) {
                toast.info(res?.message)
            } else {
                toast.success(res?.message || "Logged succesfully")
                dispatch(setAdminDetails({}))
                navigate("/")
            }

        } catch (error) {
            toast.info(error?.message || "Unable to logout")
        } finally {
            setLoading(false)
        }
    }

    return (
        <nav className="card border-b sticky z-1000 top-0 w-full border-primary/10 h-16 px-6 flex items-center justify-between">
            {/* Left */}
            <Link to="/dashboard" className="flex items-center gap-3">
                <img
                    src={logo}
                    alt="Logo"
                    className="h-9 w-auto object-contain"
                />
            </Link>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Admin Info */}
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                            {admin?.name?.charAt(0)?.toUpperCase() || "A"}
                        </span>
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-primary font-medium text-sm">
                            {admin?.name || "Admin"}
                        </p>

                        <p className="text-muted text-xs">
                            {admin?.email || "Administrator"}
                        </p>
                    </div>
                </div>

                {/* Logout */}
                <button
                    type="button"
                    disabled={loading}
                    onClick={handleLogOut}
                    className="button-secondary px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition"
                >
                    {loading ? <div className='w-fit h-fit animate-spin'><LoaderCircle /></div> : "Logout"}
                </button>
            </div>
        </nav>
    );
};



export default Nav;