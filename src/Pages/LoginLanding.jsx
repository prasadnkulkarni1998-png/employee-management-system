import React from 'react'
import LoginLeftSide from '../Componants/LoginLeftSide'
import { ArrowRight, ArrowRightIcon, Shield, User } from "lucide-react"
import { Link } from 'react-router-dom'

const LoginLanding = () => {
  const portalOptions = [

    {
      to : "/login/admin",
      title : "Admin Portal",
      description : "Manage your system",
      icon: Shield
    },
    {
      to : "/login/employee",
      title : "Employee Portal",
      description : "Acess your Account",
      icon: User
    }
  ]

  return (
    <div className='min-h-screen flex flex-col md:flex-row'>
      <LoginLeftSide />
      <div className='w-full md:w-1/2 flex flex-col items-center      justify-center p-6 sm:p-12 lg:p-16 '>
         {/* header */}
            <div className='w-full max-w-md text-center '>
              <h2 className='text-3xl font-medium text-slate-900 tracking-tight mb-3'>Welcome back</h2>
              <p className='text-slate-500'>Select your portal to securely access the system</p>
            </div>

            {/* Potals list */}

            <div className='space-y-4'>
              {portalOptions.map((portal) => (

                <Link key={portal.to} to= {portal.to} className='group block bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6 transition-all duration-300 mt-4 hover:border-indigo-400 hover: bg-indigo-50'>
                  <div className=' flex items-center justify-between gap-4 sm:gap-5'>
                    <h3 className='text-lg text-slate-800 group-hover:text-indigo-600 mb-1 transition-colors '>{portal.title}</h3>
                    <ArrowRightIcon  className='w-4 h-4 text-slate-400 '/>

                  </div>
                
                </Link>


              ))}

            </div>
            {/* Footer */}
            <div className='mt-12 text-center md:text-left text-sm text-slate-400'>
              <p> &copy;{new Date().getFullYear()} All rights are reserved</p>
            </div>
            
          
        </div>


    </div>
  )
}

export default LoginLanding
