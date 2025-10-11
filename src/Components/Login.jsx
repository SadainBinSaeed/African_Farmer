// import React from 'react'

// export const Login = () => {
//   return (
//     <div className='max-w-[1200px] w-full mx-auto my-20'>
//       <h1 className='text-3xl pl-20 text-green-800  sm:text-4xl md:text-5xl lg:text-6xl pb-16 sm:pb-24'>Login</h1>

//       <div className='pl-20 ]'>
//         <h2 className='text-[22px] outline-0'>Email or Phone Number</h2>
//         <input className='border-b-2  border-green-700 w-[500px] outline-none focus:outline-none focus:ring-0' type="email" />
//       </div>

//       <div className='pl-20 mt-30'>
//         <h2 className='text-[22px] outline-0'>Password</h2>
//         <input className='border-b-2  border-green-700 w-[500px] outline-none focus:outline-none focus:ring-0' type="password" />
//       </div>

//       <div className='pl-20 pt-20'>
//         <button className='bg-gradient-to-t from-green-500 to-green-800 text-white w-40 h-12 rounded-[10px] cursor-pointer' type='submit'>Login</button>
//       </div>
//     </div>
//   )
// }





import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    // reset errors first
    setEmailError('')
    setPasswordError('')

    // validation
    let valid = true
    if (!email) {
      setEmailError('Please enter your email or phone number')
      valid = false
    }
    if (!password) {
      setPasswordError('Please enter your password')
      valid = false
    }

    if (!valid) return

    // check password
    if (password !== '123') {
      setPasswordError('Incorrect password')
      return
    }

    // email-based navigation
    if (email === 'client@gmail.com') {
      navigate('/hero')
    } else if (email === 'supplier@gmail.com') {
      navigate('/quotation')
    } else if (email === 'delivery@gmail.com') {
      navigate('/delivery')
    } else {
      setEmailError('Invalid email address')
    }
  }

  return (
    <div className='max-w-[1200px] w-full mx-auto my-20'>
      <h1 className='text-3xl pl-20 text-green-800 sm:text-4xl md:text-5xl lg:text-6xl pb-16 sm:pb-24'>Login</h1>

      {/* Email Field */}
      <div className='pl-20'>
        <h2 className='text-[22px] outline-0'>Email or Phone Number</h2>
        <input
          className={`border-b-2 w-[500px] outline-none focus:outline-none focus:ring-0 ${
            emailError ? 'border-red-500' : 'border-green-700'
          }`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && (
          <p className='text-red-500 text-sm mt-1'>{emailError}</p>
        )}
      </div>

      {/* Password Field */}
      <div className='pl-20 mt-10'>
        <h2 className='text-[22px] outline-0'>Password</h2>
        <input
          className={`border-b-2 w-[500px] outline-none focus:outline-none focus:ring-0 ${
            passwordError ? 'border-red-500' : 'border-green-700'
          }`}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passwordError && (
          <p className='text-red-500 text-sm mt-1'>{passwordError}</p>
        )}
      </div>

      {/* Login Button */}
      <div className='pl-20 pt-20'>
        <button
          className='bg-gradient-to-t from-green-500 to-green-800 text-white w-40 h-12 rounded-[10px] cursor-pointer hover:opacity-90'
          type='button'
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  )
}
