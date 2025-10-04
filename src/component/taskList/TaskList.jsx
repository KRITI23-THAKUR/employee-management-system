import React from 'react'

const TaskList = () => {
  return (
    <div id="tasklist" className='h-[55%] overflow-x-auto flex items-center gap-5 justify-start flex-nowrap w-full py-5  mt-10'>
      <div className=' text-amber-50 flex-shrink-0 h-full w-[300px] rounded-xl bg-red-400'>


        <div className='flex justify-between p-2'>
          <h3 className='bg-red-600 p-2 text-sm rounded'>High</h3>
          <h4>27 sept 2025</h4>
        </div >
        <h2 className='mt-5 text-xl font-bold flex flex-col items-center '>Make a fullstack project</h2>
        <p className='mt-2 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam nam maxime numquam illum, dolor sint.
        </p>
      </div>



      <div className=' text-amber-50 flex-shrink-0 h-full w-[300px] rounded-xl bg-yellow-500'>

        <div className='flex justify-between p-2'>
          <h3 className='bg-red-600 p-2 text-sm rounded'>High</h3>
          <h4>27 sept 2025</h4>
        </div >
        <h2 className='mt-5 text-xl font-bold flex flex-col items-center '>Make a fullstack project</h2>
        <p className='mt-2 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam nam maxime numquam illum, dolor sint.
        </p>
      </div>
      <div className=' text-amber-50 flex-shrink-0 h-full w-[300px] rounded-xl bg-blue-400'>


        <div className='flex justify-between p-2'>
          <h3 className='bg-red-600 p-2 text-sm rounded'>High</h3>
          <h4>27 sept 2025</h4>
        </div >
        <h2 className='mt-5 text-xl font-bold flex flex-col items-center '>Make a fullstack project</h2>
        <p className='mt-2 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam nam maxime numquam illum, dolor sint.
        </p>
      </div>
      <div className=' text-amber-50 flex-shrink-0 h-full w-[300px] rounded-xl bg-green-400'>


        <div className='flex justify-between p-2'>
          <h3 className='bg-red-600 p-2 text-sm rounded'>High</h3>
          <h4>27 sept 2025</h4>
        </div >
        <h2 className='mt-5 text-xl font-bold flex flex-col items-center '>Make a fullstack project</h2>
        <p className='mt-2 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam nam maxime numquam illum, dolor sint.
        </p>
      </div>
      </div>
    
  )
}

export default TaskList
