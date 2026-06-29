import React, { useCallback, useEffect, useState } from 'react'
import { dummyEmployeeData, DEPARTMENTS,} from '../assets/assets'
import { PlusIcon, Search, SearchIcon, XIcon } from 'lucide-react'
import EmployeeCard from '../Componants/EmployeeCard'

const Employees = () => {
  const[employee, setEmployees] = useState([])
  const[loading, setLoading] = useState(true)
  const[search, setSearch] = useState('')
  const[selectDept, setSelectDept] = useState("")
  const[editEmployee, setEditEmployee] = useState(null)
  const[showEditModal, setShowEditModal] = useState(false)
  const[showCreateModal, setShowCreateModal] = useState(false)
  const[firstName, setFirstName] = useState('')
  const[lastName, setLastName] = useState('')
  const[department , setDepartment] = useState('')
  const[position, setPosition] = useState('')

  const handleCreateEmployee = () => {

    const newEmployee = {
      id: Date.now(),
      firstName,
      lastName,
      department,
      position,
      isDelete: false
    }
    setEmployees((prev) => [...prev, newEmployee])
    setFirstName('')
    setLastName('')
    setPosition('')
    setDepartment('')

    setShowCreateModal(false)
  }
 
  
  const fetchEmployees = useCallback( async () => {
    setLoading(true)
    setEmployees(dummyEmployeeData.filter((emp)=>(selectDept ? emp.department === selectDept : true) ))
    setTimeout(() => {
      setLoading(false)
    } ,1000)

  } ,[])

   useEffect( () => {
    fetchEmployees()
   },[])

   const filtered = employee.filter((emp) => `${emp.firstName} ${emp.lastName} ${emp.position}`.toLowerCase().includes(search.toLowerCase()))
   

  return (
    <div className='animate-fade-in'>
      {/* Page header */}
      <div className = "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className='page-title'>Employees</h1>
          <p className='page-subtitle'>Manage your team members</p>
        </div>
        <button className='btn-primary flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer'
         onClick={() => setShowCreateModal(true)} >
          <PlusIcon size={16}/> Add Employee
        </button>

      </div>
      {/*search bar */}
      <div className ='flex flex-col sm:flex-row gap-3 mb-6'>
        <div className='relative flex-1' >
          <SearchIcon className = 'absolute left-3.5 top-1/2 w-4 h-4 text-slate-400 -translate-y-1/2 ' />
          <input placeholder='Search employees .......' className='w-full pl-10' onChange={(e) => setSearch(e.target.value)} value={search}  />
        </div>

        <select value={selectDept} onChange={(e) => setSelectDept(e.target.value)} className = "max-w-40 ">
          <option value="">All Departments</option>
          {DEPARTMENTS.map((deptName) => (
            <option value={deptName} key={deptName}>{deptName}</option>
          ))}
        
        </select>
      </div>

      {/* Employee table */}

      {loading ? (
        <div className='flex justify-center p-12'>
          <div className='animate-spin h-8 w-8 border-2 border-indigo-600 border-t-transparent rounded-full' />
        </div>
      ):(
        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5'>
          {filtered.length === 0 ? (
            <p>No Employee found</p>
          ):(
            filtered.map((emp) => <EmployeeCard key={emp.id} employee = {emp} onDelete = {fetchEmployees}  />)

          
          )}
        </div>
      )}

      {/* Create Employee Modal */}
      {showCreateModal && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center z-50 p-4 ' onClick={() => setShowCreateModal(false)}>
         
        <div className=' relative bg-white w-full max-w-3xl my-8 rounded-2xl  shadow-xl animate-fade-in ' onClick={(e) => e.stopPropagation()}>

          <div className='flex items-center justify-between p-6 '>
            <div>
               <h2 className='text-2xl font-semibold text-slate-800'>
              Add Employee
            </h2>
            <p className='text-slate-500 text-sm mt-1'>
              Create a new employee profile
            </p>  
            </div>
             <button className='text-slat-400 hover:text-slate-700 text-xl' onClick={() => setShowCreateModal(false)}>
            < XIcon />

             </button>

           
          </div>
          {/* Form */}
          <div className='p-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label  className='text-sm text-slate-800'>First Name</label>
              <input type="text"
               placeholder='Enter first name'
               value={firstName}
              onChange={(e) => {
               setFirstName(e.target.value)
              }}
               className='w-full border border-slate-300 rounded-lg p-3 mt-1 ' />
              
            </div>

            <div>
              <label  className='text-sm text-slate-800'>Last Name</label>
              <input type="text"
               placeholder='Enter last name'
               onChange={(e) => setLastName(e.target.value)}
               value={lastName}
                className='w-full border border-slate-300 rounded-lg p-3 mt-1' />
            </div>

            <div>
              <label className='text-sm text-slate-800'>
                Email
              </label>
              <input type="email" placeholder='Enter email' className='w-full border border-slate-300 rounded-lg p-3 mt-1' />
            </div>
            <div>
              <label className='text-sm text-slate-800'>Department</label>
              <select  className='w-full border border-slate-300 rounded-lg p-3 mt-1'
              value = {department}
              onChange={(e) => setDepartment(e.target.value)}
              ><option>Select Department</option>
              {DEPARTMENTS.map((dept) => {
                return(
                   <option value={dept} key={dept}>{dept}</option>
                )
               
              })}
              </select>
            </div>
             <div>
              <label className='text-sm text-slate-800'>
                Position
              </label>
              <input type="text" placeholder='Enter position' 
              onChange={(e) => setPosition(e.target.value)}
              value = {position}
              className='w-full border border-slate-300 rounded-lg p-3 mt-1' />
            </div>
             <div>
              <label className='text-sm text-slate-800'>
                Phone
              </label>
              <input type="phone" placeholder='Enter phone number' className='w-full border border-slate-300 rounded-lg p-3 mt-1' />
            </div>
             
            <div>

            </div>
              
          
          </div>
      {/* Footer button */}
      <div className='flex justify-end gap-3 p-3  border-t border-slate-200 '>
      <button className='px-5 py-2 rounded-lg border border-slate-300' onClick = {() => setShowCreateModal(false)}>
      Cancel
      </button>

      <button className='px-5 py-2 roounded-lg bg-indigo-600 text-white hover:bg-indigo-700' onClick={handleCreateEmployee}>
      Create Employee
      
      </button>


      </div>
      
         
        </div>
        
        
        </div>
      )}

      {/* Edit Employee Modal */}
      

      
    </div>
  )
}

export default Employees
