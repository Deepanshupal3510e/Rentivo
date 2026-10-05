import React, { useEffect, useState } from "react";

import {
    ArrowLeft,
    Check,
    Eye,
    EyeOff,
    LoaderCircle,
    LockKeyhole,
    Mail,
    ShieldCheck,
} from "lucide-react";

import logo from "../../../assets/logos/brand_logo.png";

import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import api from "../../../config/api";

const ForgotPassword = () => {
    const navigate = useNavigate();

    // =====================================================
    // STATE
    // =====================================================

    const [step, setStep] = useState(1);

    const [email, setEmail] = useState("");

    const [otp, setOtp] = useState(["", "", "", ""]);

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [errors, setErrors] = useState({});

    const [loading, setLoading] = useState(false);

    const [resendTimer, setResendTimer] = useState(60);

    // =====================================================
    // EMAIL VALIDATION
    // =====================================================

    const validateEmail = () => {
        const trimmedEmail = email.trim();

        if (!trimmedEmail) {
            setErrors({
                email: "Email address is required.",
            });

            return false;
        }

        const emailRegex =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailRegex.test(trimmedEmail)) {
            setErrors({
                email: "Please enter a valid email address.",
            });

            return false;
        }

        setErrors({});

        return true;
    };

    // =====================================================
    // PASSWORD VALIDATION
    // =====================================================

    const validatePassword = () => {
        const newErrors = {};

        if (!password.trim()) {
            newErrors.password = "Password is required.";
        } else if (password.length < 8) {
            newErrors.password =
                "Password must be at least 8 characters.";
        }

        if (!confirmPassword.trim()) {
            newErrors.confirmPassword =
                "Please confirm your password.";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword =
                "Passwords do not match.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // =====================================================
    // OTP TIMER
    // =====================================================

    useEffect(() => {
        if (step !== 2 || resendTimer <= 0) {
            return;
        }

        const timer = setInterval(() => {
            setResendTimer((previous) => previous - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [step, resendTimer]);

    // =====================================================
    // SEND OTP
    // =====================================================

    const handleSendOtp = async (e) => {
        e.preventDefault();

        // Validate email before loading
        if (!validateEmail()) {
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                api.auth.sendResetPasswordOtp,
                {
                    email: email.trim(),
                }
            );

            if (res?.data?.success) {
                toast.success(
                    res?.data?.message || "OTP sent successfully."
                );

                // Reset OTP
                setOtp(["", "", "", ""]);

                // Reset timer
                setResendTimer(60);

                // Clear errors
                setErrors({});

                // Go to OTP step
                setStep(2);

                // Focus first OTP input
                setTimeout(() => {
                    document.getElementById("otp-0")?.focus();
                }, 100);
            } else {
                toast.error(
                    res?.data?.message || "Unable to send OTP."
                );
            }
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to send OTP.";

            if (message === "Otp already sended on mail") setStep(step + 1)

            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // OTP CHANGE
    // =====================================================

    const handleOtpChange = (value, index) => {
        // Only allow one digit
        if (!/^\d?$/.test(value)) {
            return;
        }

        const newOtp = [...otp];

        newOtp[index] = value;

        setOtp(newOtp);

        // Remove OTP error
        if (errors.otp) {
            setErrors((previous) => ({
                ...previous,
                otp: "",
            }));
        }

        // Move to next input
        if (value && index < otp.length - 1) {
            document
                .getElementById(`otp-${index + 1}`)
                ?.focus();
        }
    };

    // =====================================================
    // OTP KEYBOARD NAVIGATION
    // =====================================================

    const handleOtpKeyDown = (e, index) => {
        // Move backwards on backspace
        if (
            e.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {
            document
                .getElementById(`otp-${index - 1}`)
                ?.focus();
        }

        // Move forward with arrow right
        if (
            e.key === "ArrowRight" &&
            index < otp.length - 1
        ) {
            document
                .getElementById(`otp-${index + 1}`)
                ?.focus();
        }

        // Move backward with arrow left
        if (e.key === "ArrowLeft" && index > 0) {
            document
                .getElementById(`otp-${index - 1}`)
                ?.focus();
        }
    };

    // =====================================================
    // OTP PASTE
    // =====================================================

    const handleOtpPaste = (e) => {
        e.preventDefault();

        const pastedData = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 4);

        if (!pastedData) {
            return;
        }

        const newOtp = ["", "", "", ""];

        pastedData.split("").forEach((digit, index) => {
            newOtp[index] = digit;
        });

        setOtp(newOtp);

        // Focus last filled / next input
        const nextIndex = Math.min(pastedData.length, 3);

        document
            .getElementById(`otp-${nextIndex}`)
            ?.focus();

        if (errors.otp) {
            setErrors((previous) => ({
                ...previous,
                otp: "",
            }));
        }
    };

    // =====================================================
    // VERIFY OTP
    // =====================================================
    // IMPORTANT:
    // There is NO API call here.
    //
    // Your backend verifies the OTP inside
    // resetPassword API.
    // =====================================================

    const handleVerifyOtp = (e) => {
        e.preventDefault();

        const otpValue = otp.join("");

        if (otpValue.length !== 4) {
            setErrors({
                otp: "Please enter the complete 4-digit OTP.",
            });

            return;
        }

        // Only move to password step
        setErrors({});

        setStep(3);
    };

    // =====================================================
    // RESEND OTP
    // =====================================================

    const handleResendOtp = async () => {
        if (resendTimer > 0 || loading) {
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                api.auth.sendResetPasswordOtp,
                {
                    email: email.trim(),
                }
            );

            if (res?.data?.success) {
                toast.success(
                    res?.data?.message || "OTP resent successfully."
                );

                // Clear previous OTP
                setOtp(["", "", "", ""]);

                // Reset timer
                setResendTimer(60);

                // Clear errors
                setErrors({});

                // Focus first OTP input
                setTimeout(() => {
                    document.getElementById("otp-0")?.focus();
                }, 100);
            } else {
                toast.error(
                    res?.data?.message || "Unable to resend OTP."
                );
            }
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to resend OTP.";

            if (message === "Otp already sended on mail") setStep(step + 1)
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // RESET PASSWORD
    // =====================================================

    const handleResetPassword = async (e) => {
        e.preventDefault();

        // Validate password
        if (!validatePassword()) {
            return;
        }

        const otpValue = otp.join("");

        // Safety check
        if (otpValue.length !== 4) {
            toast.error("Invalid OTP.");
            setStep(2);
            return;
        }

        try {
            setLoading(true);

            /*
             * IMPORTANT:
             *
             * Your reset API receives:
             *
             * {
             *     email,
             *     otp,
             *     password
             * }
             *
             * Backend will:
             * 1. Find OTP
             * 2. Check expiry
             * 3. Check attempts
             * 4. Verify OTP
             * 5. Delete OTP
             * 6. Hash password
             * 7. Update admin password
             */

            const res = await axios.post(
                api.auth.resetPassword,
                {
                    email: email.trim(),
                    otp: otpValue,
                    password,
                }
            );

            if (res?.data?.success) {
                toast.success(
                    res?.data?.message ||
                    "Password reset successfully."
                );

                // Clear sensitive data
                setOtp(["", "", "", ""]);
                setPassword("");
                setConfirmPassword("");

                // Navigate to login
                navigate("/");
            } else {
                toast.error(
                    res?.data?.message ||
                    "Unable to reset password."
                );
            }
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to reset password.";

            toast.error(message);

            /*
             * If backend says OTP is invalid/expired,
             * send user back to OTP step.
             */

            if (
                message.toLowerCase().includes("otp") ||
                message.toLowerCase().includes("expired")
            ) {
                setStep(2);
            }
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // CHANGE EMAIL
    // =====================================================

    const handleChangeEmail = () => {
        setStep(1);

        setOtp(["", "", "", ""]);

        setPassword("");

        setConfirmPassword("");

        setErrors({});

        setResendTimer(60);
    };

    // =====================================================
    // GO BACK TO OTP
    // =====================================================

    const handleBackToOtp = () => {
        setStep(2);

        setErrors({});
    };

    // =====================================================
    // RENDER
    // =====================================================

    return (
        <div className="min-h-screen bg-main flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md">

                {/* =================================================
                    LOGO
                ================================================= */}

                <div className="flex justify-center mb-8">
                    <img
                        src={logo}
                        alt="Brand Logo"
                        className="h-12 w-auto object-contain"
                    />
                </div>

                {/* =================================================
                    CARD
                ================================================= */}

                <div className="card border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">

                    {/* =================================================
                        ICON
                    ================================================= */}

                    <div className="flex justify-center mb-5">

                        <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center">

                            {step === 1 && (
                                <LockKeyhole
                                    size={27}
                                    strokeWidth={1.8}
                                    className="text-accent"
                                />
                            )}

                            {step === 2 && (
                                <Mail
                                    size={27}
                                    strokeWidth={1.8}
                                    className="text-accent"
                                />
                            )}

                            {step === 3 && (
                                <ShieldCheck
                                    size={27}
                                    strokeWidth={1.8}
                                    className="text-accent"
                                />
                            )}

                        </div>

                    </div>

                    {/* =================================================
                        HEADING
                    ================================================= */}

                    <div className="text-center mb-7">

                        <h1 className="text-2xl font-bold text-primary">

                            {step === 1 && "Forgot Password?"}

                            {step === 2 && "Verify OTP"}

                            {step === 3 && "Create New Password"}

                        </h1>

                        <p className="text-muted text-sm mt-2 leading-6">

                            {step === 1 &&
                                "Enter your registered email address and we'll send you a verification code."
                            }

                            {step === 2 &&
                                `We've sent a 4-digit verification code to ${email}.`
                            }

                            {step === 3 &&
                                "Create a new password to secure your account."
                            }

                        </p>

                    </div>

                    {/* =================================================
                        PROGRESS
                    ================================================= */}

                    <div className="flex items-center mb-8">

                        {/* STEP 1 */}

                        <div
                            className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 1
                                    ? "bg-accent text-white"
                                    : "bg-gray-200 text-gray-500"
                                }`}
                        >
                            {step > 1 ? (
                                <Check size={16} />
                            ) : (
                                "1"
                            )}
                        </div>

                        {/* LINE */}

                        <div className="flex-1 h-1 bg-gray-200 mx-2 rounded">

                            <div
                                className="h-full bg-accent rounded transition-all duration-300"
                                style={{
                                    width:
                                        step >= 2
                                            ? "100%"
                                            : "0%",
                                }}
                            />

                        </div>

                        {/* STEP 2 */}

                        <div
                            className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 2
                                    ? "bg-accent text-white"
                                    : "bg-gray-200 text-gray-500"
                                }`}
                        >
                            {step > 2 ? (
                                <Check size={16} />
                            ) : (
                                "2"
                            )}
                        </div>

                        {/* LINE */}

                        <div className="flex-1 h-1 bg-gray-200 mx-2 rounded">

                            <div
                                className="h-full bg-accent rounded transition-all duration-300"
                                style={{
                                    width:
                                        step >= 3
                                            ? "100%"
                                            : "0%",
                                }}
                            />

                        </div>

                        {/* STEP 3 */}

                        <div
                            className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 3
                                    ? "bg-accent text-white"
                                    : "bg-gray-200 text-gray-500"
                                }`}
                        >
                            3
                        </div>

                    </div>

                    {/* =================================================
                        STEP 1 - EMAIL
                    ================================================= */}

                    {step === 1 && (
                        <form onSubmit={handleSendOtp}>

                            <div>

                                <label className="block text-sm font-medium text-primary mb-2">
                                    Email Address
                                </label>

                                <div className="relative">

                                    <Mail
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                    />

                                    <input
                                        type="email"
                                        value={email}
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        disabled={loading}
                                        onChange={(e) => {
                                            setEmail(e.target.value);

                                            if (errors.email) {
                                                setErrors((previous) => ({
                                                    ...previous,
                                                    email: "",
                                                }));
                                            }
                                        }}
                                        className={`w-full h-11 pl-10 pr-4 rounded-lg border ${errors.email
                                                ? "border-red-500"
                                                : "border-gray-200"
                                            } bg-white text-primary outline-none focus:border-accent transition disabled:opacity-60`}
                                    />

                                </div>

                                {errors.email && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.email}
                                    </p>
                                )}

                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full button-primary h-11 rounded-lg mt-6 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >

                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            size={18}
                                            className="animate-spin"
                                        />

                                        Sending OTP...
                                    </>
                                ) : (
                                    <>
                                        Send OTP
                                    </>
                                )}

                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/")}
                                disabled={loading}
                                className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-muted hover:text-primary transition"
                            >
                                <ArrowLeft size={16} />

                                Back to Login
                            </button>

                        </form>
                    )}

                    {/* =================================================
                        STEP 2 - OTP
                    ================================================= */}

                    {step === 2 && (
                        <form onSubmit={handleVerifyOtp}>

                            {/* OTP INPUTS */}

                            <div className="flex justify-center gap-3">

                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        disabled={loading}
                                        autoComplete="one-time-code"
                                        onChange={(e) =>
                                            handleOtpChange(
                                                e.target.value,
                                                index
                                            )
                                        }
                                        onKeyDown={(e) =>
                                            handleOtpKeyDown(
                                                e,
                                                index
                                            )
                                        }
                                        onPaste={
                                            index === 0
                                                ? handleOtpPaste
                                                : undefined
                                        }
                                        className={`w-14 h-14 text-center text-xl font-semibold rounded-lg border ${errors.otp
                                                ? "border-red-500"
                                                : "border-gray-200"
                                            } text-primary outline-none focus:border-accent transition`}
                                    />
                                ))}

                            </div>

                            {errors.otp && (
                                <p className="text-red-500 text-xs text-center mt-3">
                                    {errors.otp}
                                </p>
                            )}

                            {/* VERIFY */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full button-primary h-11 rounded-lg mt-6 flex items-center justify-center gap-2 disabled:opacity-60"
                            >
                                Verify OTP
                            </button>

                            {/* RESEND */}

                            <div className="text-center mt-5">

                                {resendTimer > 0 ? (
                                    <p className="text-sm text-muted">
                                        Resend OTP in{" "}
                                        <span className="font-semibold text-primary">
                                            {resendTimer}s
                                        </span>
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        disabled={loading}
                                        className="text-sm font-medium text-accent hover:underline disabled:opacity-50"
                                    >
                                        {loading
                                            ? "Sending..."
                                            : "Resend OTP"}
                                    </button>
                                )}

                            </div>

                            {/* CHANGE EMAIL */}

                            <button
                                type="button"
                                onClick={handleChangeEmail}
                                disabled={loading}
                                className="w-full mt-4 text-sm text-muted hover:text-primary transition"
                            >
                                Change email address
                            </button>

                        </form>
                    )}

                    {/* =================================================
                        STEP 3 - NEW PASSWORD
                    ================================================= */}

                    {step === 3 && (
                        <form onSubmit={handleResetPassword}>

                            {/* PASSWORD */}

                            <div>

                                <label className="block text-sm font-medium text-primary mb-2">
                                    New Password
                                </label>

                                <div className="relative">

                                    <LockKeyhole
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={password}
                                        placeholder="Enter new password"
                                        autoComplete="new-password"
                                        disabled={loading}
                                        onChange={(e) => {
                                            setPassword(e.target.value);

                                            if (errors.password) {
                                                setErrors((previous) => ({
                                                    ...previous,
                                                    password: "",
                                                }));
                                            }
                                        }}
                                        className={`w-full h-11 pl-10 pr-11 rounded-lg border ${errors.password
                                                ? "border-red-500"
                                                : "border-gray-200"
                                            } bg-white text-primary outline-none focus:border-accent transition`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>

                                </div>

                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.password}
                                    </p>
                                )}

                            </div>

                            {/* CONFIRM PASSWORD */}

                            <div className="mt-5">

                                <label className="block text-sm font-medium text-primary mb-2">
                                    Confirm Password
                                </label>

                                <div className="relative">

                                    <LockKeyhole
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                    />

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={confirmPassword}
                                        placeholder="Confirm new password"
                                        autoComplete="new-password"
                                        disabled={loading}
                                        onChange={(e) => {
                                            setConfirmPassword(
                                                e.target.value
                                            );

                                            if (
                                                errors.confirmPassword
                                            ) {
                                                setErrors((previous) => ({
                                                    ...previous,
                                                    confirmPassword: "",
                                                }));
                                            }
                                        }}
                                        className={`w-full h-11 pl-10 pr-11 rounded-lg border ${errors.confirmPassword
                                                ? "border-red-500"
                                                : "border-gray-200"
                                            } bg-white text-primary outline-none focus:border-accent transition`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>

                                </div>

                                {errors.confirmPassword && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.confirmPassword}
                                    </p>
                                )}

                            </div>

                            {/* RESET PASSWORD */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full button-primary h-11 rounded-lg mt-6 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >

                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            size={18}
                                            className="animate-spin"
                                        />

                                        Resetting Password...
                                    </>
                                ) : (
                                    <>
                                        Reset Password
                                    </>
                                )}

                            </button>

                            {/* BACK TO OTP */}

                            <button
                                type="button"
                                onClick={handleBackToOtp}
                                disabled={loading}
                                className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-muted hover:text-primary transition"
                            >
                                <ArrowLeft size={16} />

                                Back to OTP
                            </button>

                        </form>
                    )}

                </div>

                {/* =================================================
                    FOOTER
                ================================================= */}

                <p className="text-center text-xs text-muted mt-6">
                    © {new Date().getFullYear()} Rentivo. All rights reserved.
                </p>

            </div>

        </div>
    );
};

export default ForgotPassword;