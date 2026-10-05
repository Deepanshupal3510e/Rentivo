import React, { useState } from 'react'
import logo from '../../../assets/logos/brand_logo.png' // adjust path to your logo
import { useEffect } from 'react'
import { handleLogin } from '../services/auth.service'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { LoaderCircle } from "lucide-react"
import { useDispatch } from 'react-redux'
import { setAdminDetails } from '../../../Store/admin.slice'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await handleLogin({ email, password })

      if (res?.success) {
        dispatch(setAdminDetails(res?.admin))
        navigate("/dashboard")
        toast.success("Login succesfully")
      } else {
        toast.info(res?.message || "asd")
      }
    } catch (error) {
      toast.info(error?.message || "Unable to login")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = "Admin Login"
  }, [])

  return (
    <div className="min-h-screen w-full bg-main flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="card rounded-2xl shadow-lg border border-gray-100 px-8 py-10">
          {/* Logo + Brand */}
          <div className="flex flex-col items-center mb-8">
            <img
              src={logo}
              alt="Rentivo"
              className="h-14 w-14 object-contain mb-3"
            />
            <h1 className="text-2xl font-bold text-primary tracking-tight">
              Rentivo
            </h1>
            <p className="text-sm text-muted mt-1">Admin Panel</p>
          </div>

          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-primary">
              Welcome back
            </h2>
            <p className="text-sm text-muted mt-1">
              Sign in to manage your rental platform
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-primary mb-2"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rentivo.com"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-primary placeholder-gray-400 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-primary"
                >
                  Password
                </label>
                <Link
                  to="forgot-password"
                  className="text-xs text-accent hover:underline cursor-pointer"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-primary placeholder-gray-400 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>



            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="button-primary flex justify-center items-center disabled:cursor-not-allowed w-full py-2.5 rounded-lg font-medium text-sm transition"
            >
              {loading ? <div className='w-fit h-fit animate-spin'><LoaderCircle /></div> : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-muted mt-6">
            © {new Date().getFullYear()} Rentivo. All rights reserved.
          </p>
        </div>

        {/* Below card hint */}
        <p className="text-center text-xs text-muted mt-4">
          Need help?{' '}
          <span className="text-accent cursor-pointer hover:underline">
            Contact support
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login