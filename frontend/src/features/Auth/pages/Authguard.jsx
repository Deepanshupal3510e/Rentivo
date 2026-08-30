import React from 'react'
import { Outlet } from 'react-router-dom'

const Authguard = () => {
  return (
    <div>
        <Outlet />
    </div>
  )
}

export default Authguard
