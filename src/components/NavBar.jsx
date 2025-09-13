import React from 'react'

function NavBar() {
  return (
    <div>
<nav className='bg-pink-600 text-white p-4 flex justify-between m-12'>
<h1 className='text-4xl font-bold font-serif'>Aswana</h1>
<ul className='flex gap-4'>
    <li>
        <a href='' className='hover:text-yellow-400'>Home</a>
    </li>
    <li>
        <a href='' className='hover:text-yellow-400'>Abouts</a>
    </li>
    <li>
        <a href='' className='hover:text-yellow-400'>skills</a>
    </li>
    <li>
        <a href='' className='hover:text-yellow-400'>projects</a>
    </li>
    <li>
        <a href='' className='hover:text-yellow-400'>contact</a>
    </li>
</ul>
</nav>

    </div>
  )
}

export default NavBar