import React, { useEffect, useState } from 'react'
import { dummyAdminDashboardData, dummyEmployeeDashboardData } from '../assets/assets'
import Loading from '../Componants/Loading'
import EmployeeDashboard from '../Componants/EmployeeDashboard'
import AdminDashboard from '../Componants/AdminDashboard'


const Dashboard = () => {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
 useEffect(() => {
  setData(dummyAdminDashboardData) // Change this to dummyEmployeeDashboardData to test employee view
  setTimeout(() => {
    setLoading(false)
 },1500)

},[])
if(loading) return <Loading />
if (!data) return <p className='text-center text-slate-500 py-12'>Failed to load the data</p>

if(data.role === 'ADMIN'){
  return < AdminDashboard data={data} />

}else{
  return <div><EmployeeDashboard data={data}/></div>
}
}

export default Dashboard
