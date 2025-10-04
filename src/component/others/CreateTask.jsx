import React from 'react'

const CreateTask = () => {
  return (
    <div className="p-5 bg-[#1c1c1c] mt-7 rounded text-white">
      <form className="flex w-full items-start justify-between">
        
        <div className="flex flex-col gap-4 w-[40%]">
          <div>
            <h3>Task Title</h3>
            <input
              className="bg-white text-black p-2 rounded w-full"
              type="text"
              placeholder="Make a UI design"
            />
          </div>

          <div>
            <h3>Date</h3>
            <input
              className="bg-white text-black p-2 rounded w-full"
              type="date"
            />
          </div>

          <div>
            <h3>Assign to</h3>
            <input
              className="bg-white text-black p-2 rounded w-full"
              type="text"
              placeholder="employee name"
            />
          </div>

          <div>
            <h3>Category</h3>
            <input
              className="bg-white text-black p-2 rounded w-full"
              type="text"
              placeholder="design, dev, etc"
            />
          </div>
        </div>

        
        <div className="flex flex-col gap-4 w-[40%]">
          <div>
            <h3>Description</h3>
            <textarea
              className="bg-white text-black p-2 rounded w-full"
              rows="10"
            ></textarea>
          </div>

          
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 self-start">
            Create Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
