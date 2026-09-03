import { useState } from 'react'
import { sendRegisterData } from '../services/auth.service'
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { toast } from 'sonner'
import GoogleAuth from './GoogleAuth'
import { Link } from 'react-router-dom'

const RegisterForm = ({ formData, setFormData, setStep, setExpireIn }) => {

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)


  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }


  const validate = () => {

    if (formData?.name?.trim()?.length < 3) return { error: true, success: false, errMessage: "Name must have more then 3 character" }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData?.email)) return { error: true, success: false, errMessage: "Please Enter a valid email address" }

    if (formData?.password?.trim().length < 8) return { error: true, success: false, errMessage: "Password must have more then 8 character" }

  }


  const handleFormSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      const validateRes = validate()
      if (validateRes?.error) return setError(validateRes?.errMessage)
      setError("")


      const registerRes = await sendRegisterData(formData)

      console.log(registerRes, "this is response")

      if (registerRes?.error) {
        setError(registerRes?.errors[0]?.message || registerRes?.message)
      }

      if (registerRes?.success) {
        setExpireIn(registerRes?.expiresIn)
        toast.success(registerRes?.message)
        setStep(1)
      }
    } catch (error) {

    } finally {
      setLoading(false)
    }

  }

  const inputClass =
    'w-full h-11 px-3 bg-white/5  outline-accent  rounded-lg text-primary placeholder:text-primary/40 transition-all duration-200 hover:border-accent/60 '

  return (
    <div className="w-full max-w-md shadow-2xl rounded-2xl bg-main px-7 py-10">

      <h1 className="text-3xl font-bold text-center font-arial">
        Create Your Account
      </h1>

      <p className="text-main/60 text-center mt-2">
        Enter your details and create your account
      </p>

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-5 mt-10">

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-semibold"
          >
            Enter your name
          </label>

          <input
            id="name"
            type="text"
            required
            autoFocus
            name="name"
            value={formData.name}
            onChange={(e) =>
              handleInputChange("name", e.target.value)
            }
            className={inputClass}
            placeholder="Enter your name"
          />
        </div>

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
            Create a password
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

          {error && <p className='text-sm font-semibold text-red-500' >{error}</p>}

          <button disabled={loading} className='h-10 w-full rounded-md button-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center font-semibold ' >{loading ? <div className='animate-spin' > <Loader2 /> </div> : "Continue"}</button>
        </div>

      </form>

      {/* saprate social login or form  */}
      <div className='flex justify-center gap-3 items-center mt-5' >
        <div className='w-[20%]  border-t-2 border-gray-400'></div>
        <p className='text-sm text-muted'>or</p>
        <div className='w-[20%]  border-t-2 border-gray-400'></div>
      </div>


      <div className='w-50 mx-auto mt-5'>

        <GoogleAuth />
      </div>

      <p className='flex justify-center items-center gap-2 mt-3'>Already have an account   <Link to="/auth/login" className='mt-1 text-accent' > Sign in</Link> </p>
    </div>
  )
}

export default RegisterForm