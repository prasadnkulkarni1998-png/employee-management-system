import React, {useState} from 'react'
import LoginLeftSide from './LoginLeftSide'
import {Link} from 'react-router-dom'
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, Loader2Icon } from 'lucide-react'


const LoginForm = ({role, title, subtitle}) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowpassword] = useState(false)
  const[error,setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!email || !password){

      setError("please fill all fields")
      return
    
    }
    setError("")
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      console.log("login success")
    },1500)
  }
  



  return (
    <div className='min-h-sceen flex flex-col md:flex-row'>
      <LoginLeftSide />
     <div className='flex-1 flex items-center  justify-center p-6 sm:p-12 bg-white '>
       <div className='w-full max-w-md animate-fade-in'>
        <Link to= '/login' className='inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors'>
        <ArrowLeftIcon size={16}/>Back to Portal
        </Link>
        <div className='mb-8'>
          <h1 className='text-2xl sm:text-3xl font-medium text-zinc-800'>{title}</h1>
          <p className='text-slate-500 text-sm sm:text-base mt-2'>{subtitle}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div>
            {/* Error*/}
            {error && (<p className='text-red-500 text-sm'>{error}</p>)}

            {/*Email */}
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-2'>Email address</label>
              <input type="email" value={email}  onChange={(e) =>setEmail(e.target.value)} required placeholder='prasasdnkulkarni1998@gamil.com'/>

              
           </div>
            {/* Password */}
            <div className = 'relative'>
              <label className='block text-sm font-medium text-slate-700 mb-2'>Password</label>
              <input type={showPassword ? 'text' : 'password'} onChange={(e) =>setPassword(e.target.value)} required placeholder='........' className='w-full border p-3 
              rounded -md'/>
               <button type='button'
                  onClick={() => setShowpassword(prev => !prev)}
                   className='absolute right-3 top-3 text-sm text-indigo-600'>
               </button>
            </div>

          </div>
          <button type='submit'
          disabled={loading}
          className='w-full bg-indigo-600 text-white py-3 rounder-md hover:bg-indigo-700 mt-3'>
            {loading && <Loader2Icon className='animate-spin h-4 w-4 mr-2' />}
           
           Sign in
          </button>


        </form>
      </div>
     </div>
     
    </div>
  )
}

export default LoginForm
