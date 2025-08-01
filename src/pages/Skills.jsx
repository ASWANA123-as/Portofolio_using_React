import React from 'react'

function Skills() {
    const skills=['HTMl','CSS','BootStrap','Angular','Javascript','Typescript','node.js']
  return (
    <div>
         <div className="mx-auto max-w-4xl px-4 py-12">
  <h2 className="text-3xl font-bold text-red-500 mb-8 border-b pb-2 border-red-200">
    Skills 
  </h2>
  <div className='grid grid-cols-2 text-gray-600 gap-4'>
    {skills.map((skill,index)=>(
<div key={index} className='bg-gray-100 rounded p-4 shadow hover:bg-pink-100'>
    {skill}

</div>
    ))}

  </div>
  </div>
    </div>
  )
}

export default Skills