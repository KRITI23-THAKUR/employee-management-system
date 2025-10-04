import React from 'react'
import Header from '../others/Header'
import TaskNumber from '../others/TaskNumber'
import TaskList from '../taskList/TaskList'

const EmployeeDashboard = () => {
    
  return (
    <div className=' h-screen p-10 bg-[#1C1C1C]'>
      <Header/>
      <TaskNumber/>
      <TaskList/>
    </div>
  )
}

export default EmployeeDashboard
