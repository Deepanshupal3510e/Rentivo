import React, { useState } from "react";
import { Link } from "react-router-dom";
import { handleForgotPassword } from "../services/auth.service";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const ForgotPass = ({ setStep, email, setEmail }) => {
    const [loading , setLoading] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!email.trim()) return;
            setLoading(true)
            const res = await handleForgotPassword({email})
            if(res?.success){
                setStep(1)
                toast.success(res?.message)
            }else{
                toast.info(res?.errors?.[0]?.message || res?.message)
            }
        } catch (error) {
            toast.info(error?.message)
        }finally{
            setLoading(false)
        }

        
        
    };

    return (
        <div className="min-h-[400px] flex items-center justify-center bg-main px-4">
            <div className="card w-full max-w-md rounded-2xl border border-gray-100 p-7 shadow-sm">

                {/* Header */}
                <div className="mb-7 text-center">
                 

                    <h2 className="text-primary text-2xl font-bold">
                        Forgot your password?
                    </h2>

                    <p className="text-muted mt-2 text-sm leading-6">
                        Enter your registered email address and we'll send you
                        a link to reset your password.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label
                            htmlFor="email"
                            className="text-primary mb-2 block text-sm font-medium"
                        >
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                            className="
                                text-primary
                                w-full
                                rounded-xl
                                border border-gray-200
                                bg-white
                                px-4 py-3
                                text-sm
                                outline-none
                                transition
                                placeholder:text-gray-400
                                focus:border-accent
                                focus:ring-2
                                focus:ring-purple-100
                            "
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="h-10 w-full rounded-md button-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center font-semibold "
                    >
                     {loading ? <div className='animate-spin' > <Loader2 /> </div> : "Send Otp"}
                    </button>
                </form>

                {/* Back to login */}
                <Link
                    to="/auth/login"
                    className="
                        secondary
                        mt-5
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-2
                        text-sm
                        font-medium
                        transition
                        hover:text-accent
                    "
                >
                    <span>←</span>
                    Back to Login
                </Link>
            </div>
        </div>
    );
};

export default ForgotPass;