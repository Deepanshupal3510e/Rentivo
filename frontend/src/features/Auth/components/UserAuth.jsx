import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { handleGetUserDetails } from '../services/auth.service'
import { setUserDetails } from '../../../store/userSlice'
import Loader from '../../loader/Loader'

const UserAuth = ({ children }) => {
    const dispatch = useDispatch()
    const user = useSelector(state => state.user)
    const [loading, setLoading] = useState()


    const getUserDetails = async () => {
        try {
            setLoading(true)
            const res = await handleGetUserDetails()

            if (res?.success) {
                dispatch(setUserDetails(res?.user))
            }

        } catch (error) {
            // console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!user?.email) {
            getUserDetails()
        }
    }, [])

    if(loading){
        return (
            <div className='w-screen h-screen flex justify-center items-center'>
                <Loader />
            </div>
        )
    }

    return children
}

export default UserAuth
