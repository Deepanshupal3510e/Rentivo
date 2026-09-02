import { GoogleLogin } from "@react-oauth/google";
import { handleGoogleAuth } from "../services/auth.service";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUserDetails } from "../../../store/userSlice";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const GoogleAuth = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleSuccess = async (credentialResponse) => {
        console.log(credentialResponse);

        try {
            setLoading(true)
            const res = await handleGoogleAuth({ credentials: credentialResponse?.credential })

            console.log(res, "this is response....")
            if (res?.success) {
                dispatch(setUserDetails(res?.user))
                navigate("/")
            }
        } catch (error) {

        }finally{
            setLoading(false)
        }
    };


    if (loading) {
        return (
            <div className="w-full h-10 rounded-sm border border-gray-400 flex justify-center items-center ">
                <div className="animate-spin"><Loader2 /></div>
            </div>
        )
    } else {
        return (
            <GoogleLogin
                onSuccess={handleSuccess}
                onError={() => {
                    console.log("Google Login Failed");
                }}
            />
        );
    }


};

export default GoogleAuth;