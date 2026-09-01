import React from 'react'
import image from "../../../assets/auth_image.png"
import LoginFrom from '../components/LoginFrom'

const Login = () => {
  return (
      <div className="min-h-[calc(100vh-56px)]  flex justify-center">

      <div className="w-full max-w-7xl px-4 md:px-8 lg:px-12 flex items-center">

        <div className="hidden lg:flex w-1/2 flex-col justify-center pr-10">

          <p className="accent text-lg font-semibold tracking-wide">
            RENT SMART. LIVE BETTER.
          </p>

          <h1 className="text-primary text-5xl font-bold font-arial mt-3 leading-tight">
            Rent What You Need. Live Without
          </h1>

          <h2 className="accent text-4xl font-bold font-arial mt-1">
            the commitment
          </h2>

          <p className="text-muted text-lg max-w-lg mt-5 leading-relaxed">
            From furniter to electronics and more. Rentivo makes qualtiy rantals simple.
            affordable and hassle free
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

          <LoginFrom />
        </div>

      </div>

    </div>
  )
}

export default Login
