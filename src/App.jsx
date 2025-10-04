import React, { useEffect, useState } from 'react'
import Login from './component/Auth/Login'
import EmployeeDashboard from './component/Dashboard/EmployeeDashboard'
import AdminDashBoard from './component/Dashboard/AdminDashBoard'
import { setLocalStorage } from './utils/LocalStorage'


const App = () => {

  const[user,setUser]=useState(null);

  const handleLogin=((email,password)=>{
   if(email=='admin@me.com' && password=='123'){
    setUser("admin");
    console.log("This is a admin")
   }
   else if(email=='user@me.com' && password=='123'){
    setUser("user");
    console.log("This is  a user")
    
   }
   else{
    alert("Invalid credentials")
   }
  })
  
  return (
    <div>
      <>
      {!user?<Login handleLogin={handleLogin}/>:' '}
      {user=="admin" ? <AdminDashBoard/>:<EmployeeDashboard/>}
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashBoard/> */}
      
      </>
    </div>
  )
}

export default App
