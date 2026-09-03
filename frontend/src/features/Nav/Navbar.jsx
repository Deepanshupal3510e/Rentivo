import React from 'react'
import logo from "../../assets/logos/nav_logo.png"
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import UserProfile from './components/UserProfile'

const Navbar = () => {
    const user = useSelector(state => state.user)
    return (
        <div className='w-full h-14 shadow-lg flex justify-between items-center sm:px-2 md:px-10 lg:px-14'>
            <Link to="/" >
                <img className='h-12 w-auto' src={logo} alt="" />
            </Link>





            {user?.email ? <UserProfile user={user} /> : <div className='flex gap-2  justify-end'>
                <Link to="/auth/register" className='cursor-pointer px-1 text-sm md:text-md md:px-3 py-1'>
                    New to Rentivo ?
                </Link>
                <Link to="/auth/login" className='bordered-button cursor-pointer duration-300  border-2 px-6 py-1 rounded-md'   >
                    Login
                </Link>
            </div>}



        </div>
    )
}

export default Navbar
