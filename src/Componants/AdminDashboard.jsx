import { Building2Icon, FileTextIcon, UserIcon,Calendar1Icon } from 'lucide-react'
import React from 'react'

const AdminDashboard = ({data}) => {
    const stats = [
              {
                    icon : UserIcon,
                    value: data.totalEmployees,
                    label: "Total Employee",
                    description: "Active Workforce",
                },

                 {
                    icon : Building2Icon,
                    value: data.totalDepartments,
                    label: "Departments",
                    description: "Organization units",
                },

                 {
                    icon : Calendar1Icon,
                    value: data.todayAttendance,
                    label: "Today's Attendance",
                     description: "Checked in Today",
                },

                 {
                    icon : FileTextIcon,
                    value: data.pendingLeaves,
                    label: "Days Present",
                    description: "Awaiting approval",
                },

    ]



  return (
    <div className='animate-fade-in'>
        <div className='page-header'>
            <h1 className='page-title'>Dashboard</h1>
            <p className='page-subtitle'>Welcome back, Admin- here's is your overview</p>

        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>
            {stats.map((s) => (
                <div key={s.label} className='card card-hover cursor-pointer p-5 sm:p-6 relative overflow-hidden group flex items-center justify-between '>
                    <div className=''>
                        <p className='text-sm font-medium text-slate-700 '>{s.label}</p>
                        <p className='text-2xl font-bold text-slate-900 mt-1'>{s.value}</p>
                    </div>
                   
                        <s.icon className=' size-10 p-2.5 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors-duration-200 ' />
                   
                </div>

            ))}

        </div>
        
        
    </div>
  )
}

export default AdminDashboard
