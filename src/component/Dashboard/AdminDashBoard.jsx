import React from "react";
import Header from "../others/Header";
import CreateTask from "../others/createtask";
import AllTask from "../others/AllTask";




const AdminDashBoard = () => {
    
    
   
  return (
    
    <div className="bg-black h-screen">
      <Header />
      <CreateTask/>
      <AllTask/>
      
    </div>
  );
};

export default AdminDashBoard;
