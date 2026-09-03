import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { handleResetPassword } from "../services/auth.service";
import { Loader2 } from "lucide-react";

const ResetPass = ({ email, setStep }) => {
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const inputRefs = useRef([]);

    const handleOtpChange = (value, index) => {
        // Only allow numbers
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);

        setOtp(newOtp);

        // Move to next input
        if (value && index < otp.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (e, index) => {
        // Move back when pressing backspace
        if (
            e.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();

        const pastedValue = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 4);

        if (!pastedValue) return;

        const newOtp = ["", "", "", ""];

        pastedValue.split("").forEach((digit, index) => {
            newOtp[index] = digit;
        });

        setOtp(newOtp);

        const nextIndex = Math.min(pastedValue.length, 3);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpValue = otp.join("");

        if (otpValue.length !== 4) {
            console.log("Please enter complete OTP");
            return;
        }

        if (password.length < 8) {
            console.log("Password must be at least 8 characters");
            return;
        }

  
        try {
            setLoading(true)

            const res = await handleResetPassword({ email, password, otp })

            if (res?.success) {
                toast.info(res?.message)
                navigate("/auth/login")
            } else {
                toast.info(res?.errors?.[0]?.message || res?.message)
            }

        } catch (error) {
            toast.info(error?.message)
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="min-h-[500px] flex items-center justify-center bg-main px-4 py-8">
            <div className="card w-full max-w-md rounded-2xl border border-gray-100 p-7 shadow-sm">

                {/* Header */}
                <div className="mb-7 text-center">

                    <h2 className="text-primary text-2xl font-bold">
                        Reset your password
                    </h2>

                    <p className="text-muted mt-2 text-sm leading-6">
                        Enter the 4-digit code sent to
                    </p>

                    <p className="text-primary mt-1 truncate text-sm font-semibold">
                        {email}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* OTP */}
                    <div>
                        <label className="text-primary mb-2 block text-sm font-medium">
                            Verification code
                        </label>

                        <div className="flex justify-center gap-3">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => {
                                        inputRefs.current[index] = el;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) =>
                                        handleOtpChange(
                                            e.target.value,
                                            index
                                        )
                                    }
                                    onKeyDown={(e) =>
                                        handleOtpKeyDown(e, index)
                                    }
                                    onPaste={
                                        index === 0
                                            ? handleOtpPaste
                                            : undefined
                                    }
                                    className="
                                        text-primary
                                        h-14
                                        w-14
                                        rounded-xl
                                        border
                                        border-gray-200
                                        bg-white
                                        text-center
                                        text-xl
                                        font-semibold
                                        outline-none
                                        transition
                                        focus:border-accent
                                        focus:ring-2
                                        focus:ring-purple-100
                                    "
                                />
                            ))}
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="text-primary mb-2 block text-sm font-medium"
                        >
                            New password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter new password"
                                autoComplete="new-password"
                                className="
                                    text-primary
                                    w-full
                                    rounded-xl
                                    border
                                    border-gray-200
                                    bg-white
                                    px-4
                                    py-3
                                    pr-12
                                    text-sm
                                    outline-none
                                    transition
                                    placeholder:text-gray-400
                                    focus:border-accent
                                    focus:ring-2
                                    focus:ring-purple-100
                                "
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="
                                    absolute
                                    right-3
                                    top-1/2
                                    -translate-y-1/2
                                    text-gray-400
                                    hover:text-accent
                                "
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        <p className="text-muted mt-1.5 text-xs">
                            Use at least 8 characters.
                        </p>
                    </div>

              
                    {/* Submit */}
                     <button
                        type="submit"
                        disabled={loading}
                        className="h-10 w-full rounded-md button-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center font-semibold "
                    >
                     {loading ? <div className='animate-spin' > <Loader2 /> </div> : "Reset password"}
                    </button>
                </form>

                {/* Back */}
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

export default ResetPass;