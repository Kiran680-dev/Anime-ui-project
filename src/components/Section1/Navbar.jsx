import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-8 px-18'>
      <h4 className='bg-black text-white uppercase px-6 py-2 rounded-full'>Anime World</h4> 
      <div>
      <ul className="flex gap-x-8">
      <li className="bg-gray-200 px-6 py-2 min-w-[120px] uppercase rounded-full tracking-widest text-sm flex items-center justify-center">
        Home
      </li>
      <li className="bg-gray-200 px-6 py-2 min-w-[120px] uppercase rounded-full tracking-widest text-sm flex items-center justify-center">
        Character
      </li>
      <li className="bg-gray-200 px-6 py-2 min-w-[120px] uppercase rounded-full tracking-widest text-sm flex items-center justify-center">
        Discover
      </li>
      <li className="bg-gray-200 px-6 py-2 min-w-[120px] uppercase rounded-full tracking-widest text-sm flex items-center justify-center">
        Login
      </li>
    </ul>
      </div>
    </div>
  )
}

export default Navbar