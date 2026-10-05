import React from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster, toast } from 'sonner';
const App = () => {

  console.log("hello world")
  return (
    <div className='hide-scrollbar'>
       <Toaster position='top-right' richColors closeButton />
      <Outlet />
    </div>
  )
}

export default App
