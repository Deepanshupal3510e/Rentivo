import React, { useEffect, useInsertionEffect, useRef, useState } from 'react'
import { register, sendRegisterData } from '../services/auth.service'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import {useNavigate} from "react-router-dom"

const RegisterOtpForm = ({ formData, setExpireIn, expireIn }) => {
  const inputRef = useRef([])
  const [error , setError] = useState("")
  const [timer, setTimer] = useState(expireIn)
  const [loading , setLoading] = useState(false)
  const [otp, setOtp] = useState(["", "", "", ""])
  const navigate = useNavigate()

  const handleInputChange = (value, index) => {
    setOtp((prev) => {
      const newOtp = [...prev]
      newOtp[index] = value
      return newOtp
    })
    inputRef.current[index + 1]?.focus()
  }

  useEffect(() => {
    inputRef.current[0]?.focus()
  }, [])



  const handleResendOtp = async () => {
    try {
      setOtp(["", "" ,"", ""])
      inputRef.current[0].focus()
      setLoading(true)
        const registerRes = await sendRegisterData(formData)


      if(registerRes?.error){
        setError(registerRes?.errors[0]?.message)
      }

      if (registerRes?.success) {
        setTimer(registerRes?.expiresIn)
        setExpireIn(registerRes?.expiresIn)
        toast.success(registerRes?.message)
        setStep(1)
      }
    } catch (error) {
      console.log(error?.reponse?.data)
    }finally{
      setLoading(false)
    }
  }


  const handleRegister = async () => {
    try {
      const joinedOtp = otp.join("")
      if(joinedOtp.length != 4) return
      setLoading(true)
        const registerRes = await register({...formData , otp : joinedOtp})

        if(registerRes?.success){
          toast.success(registerRes?.message)
          navigate("/auth/login")
        }else{
          toast.info(registerRes?.message)
        }
    } catch (error) {
        console.log(error , "this is error")
    }finally{
      setLoading(false)
    }
  }


  useEffect(() => {
    const interval =setInterval(() => {
      if(timer > 0){
        setTimer((prev) => prev -1)
      }
    },1000)

    return () => clearInterval(interval)
  },[expireIn])

  const handleKeyPress = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRef.current[index - 1]?.focus()
      }
    }
    if(e.key === "Enter"){
      handleRegister()
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] w-full flex items-center justify-center px-4">

      <div className="w-full max-w-md rounded-2xl bg-main px-6 py-10 sm:px-10 shadow-2xl">

        <div className="text-center">
          <h1 className="text-3xl font-bold font-arial">
            Enter Your OTP
          </h1>

          <p className="mt-3 text-sm text-main/60">
            We've sent a verification code to your email
          </p>

          <p className="mt-1 text-sm font-medium text-accent">
            {formData?.email}
          </p>
        </div>


        <div className="mt-10 flex justify-center gap-3 sm:gap-4">

          {otp.map((value, index) => {
            return (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                ref={(el) => (inputRef.current[index] = el)}
                value={value}
                onKeyDown={(e) => handleKeyPress(e, index)}
                onChange={(e) =>
                  handleInputChange(e.target.value, index)
                }
                className="
              h-12 w-12
              sm:h-14 sm:w-14
              rounded-xl
              border border-main/20
              bg-main
              text-center text-xl font-semibold
              outline-none
              transition-all duration-200
              focus:border-accent
              focus:ring-2 focus:ring-accent/20
            "
              />
            )
          })}

        </div>

        {error && <p className='text-sm font-semibold text-red-500' >{error}</p>}


        {/* Verify Button */}
        <button
        disabled={loading}
        onClick={handleRegister}
          type="button"
          className="h-10 mt-3 w-full rounded-md button-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex justify-center items-center font-semibold "
        >
         {loading ? <div className='animate-spin' > <Loader2 /> </div> : " Verify OTP"} 
        </button>


        <div className="mt-6 text-center text-sm">
          <span className="text-main/60">
            Didn't receive the code?
          </span>

          <button
            onClick={handleResendOtp}
            disabled={timer > 0 || loading}
            type="button"
            className="ml-1 cursor-pointer disabled:cursor-not-allowed font-semibold text-accent hover:underline"
          >
            Resend OTP
          </button>
        </div>

        {timer > 0 && <p className='text-center text-muted'> Resend in {timer}</p>}
      </div>

      

    </div>
  )
}

export default RegisterOtpForm
