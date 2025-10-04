import React from 'react'

const Header = () => {
  return (
    <div className="flex items-end justify-between bg-black " >
      <h1 className='text-2xl text-white font-medium'>HELLO<br/><span className='text-3xl font-semibold'>Kriti</span></h1>
      <button className="bg-red-600 text-lg font-medium text-white border-2 p-1">Logout</button>
    </div>
  )
}

export default Header
