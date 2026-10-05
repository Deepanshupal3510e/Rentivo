import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const ProtectAuth = ({ children }) => {
    const navigate = useNavigate()

    const admin = useSelector((state) => state.admin)

    useEffect(() => {
        if (admin.email) navigate("/dashboard")
    }, [admin])

    return children
}

export default ProtectAuth
