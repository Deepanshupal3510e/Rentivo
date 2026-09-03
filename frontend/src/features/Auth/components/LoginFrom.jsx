import { Eye, EyeOff, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { handleLogin } from '../services/auth.service'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { setUserDetails } from '../../../store/userSlice'
import { useNavigate } from 'react-router-dom'
import GoogleAuth from './GoogleAuth'
import {Link} from "react-router-dom"

const LoginFrom = () => {
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        isRemember: false
    })

    const handleInputChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }))
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const res = await handleLogin({ ...formData })

            if (res?.success) {
                toast.success(res?.message)
                dispatch(setUserDetails(res?.user))
                navigate("/")
            } else {
                toast.info(res?.message)
            }


        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }


    const inputClass =
        'w-full h-11 px-3 bg-white/5  outline-accent  rounded-lg text-primary placeholder:text-primary/40 transition-all duration-200 hover:border-accent/60 '

    return (
        <div className="w-full max-w-md shadow-2xl rounded-2xl bg-main px-7 pt-10 pb-2">

            <h1 className="text-3xl font-bold text-center font-arial">
                Welcome Back
            </h1>

            <p className="text-main/60 text-center mt-2">
                Login to continue with Rentivo
            </p>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5 mt-10">

                {/* Email */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-semibold"
                    >
                        Enter your email
                    </label>

                    <input
                        id="email"
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={(e) =>
                            handleInputChange("email", e.target.value)
                        }
                        className={inputClass}
                        placeholder="hello@example.com"
                    />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-2 relative">
                    <label
                        htmlFor="password"
                        className="text-sm font-semibold"
                    >
                        Enter your password
                    </label>

                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        required
                        name="password"
                        value={formData.password}
                        onChange={(e) =>
                            handleInputChange("password", e.target.value)
                        }
                        className={inputClass}
                        placeholder="••••••••"
                    />

                    <button type="button" className='absolute right-2 top-8 text-sm p-1 cursor-pointer text-muted' onClick={(e) => setShowPassword(!showPassword)} >{showPassword ? <Eye /> : <EyeOff />}</button>

                    
                    

                    <button disabled={loading} className='h-10 w-full rounded-md button-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center font-semibold ' >{loading ? <div className='animate-spin' > <Loader2 /> </div> : "Continue"}</button>
                </div>

            </form>
            <Link to="/auth/forgot-password" className='mt-1 text-accent' > Forgot password </Link>

            {/* saprate social login or form  */}
            <div className='flex justify-center gap-3 items-center mt-5' >
                <div className='w-[20%]  border-t-2 border-gray-400'></div>
                <p className='text-sm text-muted'>or</p>
                <div className='w-[20%]  border-t-2 border-gray-400'></div>
            </div>


            <div className='w-50 mx-auto mt-5'>

            <GoogleAuth />
            </div>

            <p className='flex justify-center items-center gap-2 mt-3'>Don't have an account   <Link to="/auth/register" className='mt-1 text-accent' > Sign up</Link> </p>
        </div>
    )
}

export default LoginFrom
