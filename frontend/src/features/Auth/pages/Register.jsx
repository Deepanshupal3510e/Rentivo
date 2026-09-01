import React, { useState } from 'react'
import RegisterForm from '../components/RegisterForm'
import RegisterOtpForm from '../components/RegisterOtpForm'
import image from "../../../assets/auth_image.png"

const Register = () => {

  const [step, setStep] = useState(0)
  const [expireIn, setExpireIn] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })


  return (
    <div className="min-h-[calc(100vh-56px)]  flex justify-center">

      <div className="w-full max-w-7xl px-4 md:px-8 lg:px-12 flex items-center">

        <div className="hidden lg:flex w-1/2 flex-col justify-center pr-10">

          <p className="accent text-lg font-semibold tracking-wide">
            RENT SMART. LIVE BETTER.
          </p>

          <h1 className="text-primary text-5xl font-bold font-arial mt-3 leading-tight">
            Create Your Account
          </h1>

          <h2 className="accent text-4xl font-bold font-arial mt-1">
            and get started!
          </h2>

          <p className="text-muted text-lg max-w-lg mt-5 leading-relaxed">
            Join Rentivo and rent furniture, electronics,
            appliances and more. Affordable, flexible
            and hassle-free.
          </p>


          <div className="mt-8">
            <img
              src={image}
              alt="Rentivo rental products"
              className="w-full max-w-2xl object-contain"
            />
          </div>

        </div>



        <div className="w-full lg:w-1/2 flex justify-center">

          {step === 0 ? (
            <RegisterForm
              formData={formData}
              setFormData={setFormData}
              setStep={setStep}
              setExpireIn={setExpireIn}
            />
          ) : (
            <RegisterOtpForm setExpireIn={setExpireIn} expireIn={expireIn} formData={formData} />
          )}

        </div>

      </div>

    </div>
  )
}

export default Register
