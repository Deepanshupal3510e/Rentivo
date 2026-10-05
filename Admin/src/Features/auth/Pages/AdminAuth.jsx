import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../loader/Loader'
import { getAdminDetails } from '../services/auth.service'
import { useNavigate } from 'react-router-dom'
import { setAdminDetails } from '../../../Store/admin.slice'

const AdminAuth = ({ children }) => {
    const dispatch = useDispatch()
    const admin = useSelector(state => state.admin)
    const [loading, setLoading] = useState()
    const navigate = useNavigate()

 

    const handlegetAdminDetails = async () => {
        try {
            setLoading(true)
            const res = await getAdminDetails()

            if (res?.error) {
                navigate("/")
            } else {
                dispatch(setAdminDetails(res?.admin))
            }

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!admin?.email) {
            handlegetAdminDetails()
        }
    }, [])

    if (loading) {
        return (
            <div className='w-screen h-screen flex justify-center items-center'>
                <Loader />
            </div>
        )
    }

    return children
}

export default AdminAuth
