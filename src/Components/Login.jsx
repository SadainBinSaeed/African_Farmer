import React from 'react'

export const Login = () => {
  return (
    <div className='max-w-[1200px] w-full mx-auto my-20'>
   <h1 className='text-3xl pl-20 text-green-800  sm:text-4xl md:text-5xl lg:text-6xl pb-16 sm:pb-24'>Login</h1>

<div className='pl-20 ]'>
    <h2 className='text-[22px] outline-0'>Email or Phone Number</h2>
    <input className='border-b-2  border-green-700 w-[500px] outline-none focus:outline-none focus:ring-0' type="email" />
</div>

<div className='pl-20 mt-30'>
    <h2 className='text-[22px] outline-0'>Password</h2>
    <input className='border-b-2  border-green-700 w-[500px] outline-none focus:outline-none focus:ring-0' type="password" />
</div>

    </div>
  )
}
