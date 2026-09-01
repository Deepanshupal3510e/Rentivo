import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './features/Nav/Navbar'
import {Toaster} from 'sonner'

const App = () => {
  return (
    <div>
      <Navbar />
        <Outlet />
        <Toaster richColors position='top-right' closeButton />
    </div>
  )
}

export default App
