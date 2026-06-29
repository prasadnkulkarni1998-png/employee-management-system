import React from 'react'
import {Toaster} from "react-hot-toast"
import {Navigate, Route, Routes} from "react-router-dom"
import LoginLanding from './Pages/LoginLanding'
import Layout from './Pages/Layout'
import Attendance from './Pages/Attendance'
import Dashboard from './Pages/Dashboard'
import Employees from './Pages/Employees'
import Leave from './Pages/Leave'
import PaySlip from './Pages/PaySlip'
import PrintPayslip from './Pages/PrintPayslip'
import Settings from './Pages/Settings'
import LoginForm from './Componants/LoginForm'

const App = () => {
  return (
    <>
    <Toaster />
    <Routes>
      <Route path='/login' element={<LoginLanding />}/>
      <Route path='/login/admin' element={<LoginForm role = "admin" title = "Admin Portal" subtitle =  "Sign in to manage the organization"/>}/>
      <Route path='/login/employee' element={<LoginForm role = "employee" title = "Employee Portal" subtitle = "Sign in to access your account"/>}/>
     <Route element = {<Layout />}>
     <Route path='/dashboard' element = {<Dashboard />} />
     <Route path='/employees' element = {<Employees />} />
     <Route path='/attendance' element = {<Attendance />} />
     <Route path='/leave' element = {<Leave />} />
     <Route path='/payslip' element = {<PaySlip />} />
     <Route path='/settings' element = {<Settings />} />
     </Route>
     <Route path='/print/payslips/:id' element = {<PrintPayslip />} />
     <Route path='*' element={<Navigate to = "/dashboard" replace />}/>
    </Routes>
    </>
  )
}

export default App
