import React, { useState } from 'react';
import authService from '../service/authService';
import {useNavigate} from 'react-router-dom'
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const[role,setRole]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('')

    const navigate=useNavigate()


  const handleSubmit =async (e) => {
    e.preventDefault()

    console.log("clicked")

    try{
        const data=await authService.login({
           email, password
        })

        console.log(data)
        
        if(data.user.role==='user'){
          navigate('/home')
        }
        else if(data.user.role==='ngo'){
          navigate(`/ngo-dash/${data.user.ngoId}`)
        }

    }
    catch(err){
        console.log(`${err}`)
    }
  };

  const [showPassword, setShowPassword] = useState(false);


return (
  <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12">
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
        Login Here
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Field */}
        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Password Field with Eye Button */}
        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        >
          Submit
        </button>
      </form>

      {/* Bottom Section */}
      <div className="mt-6 text-center text-sm text-gray-600">
        <p>Already have an account?</p>
        <button
          type="button"
          onClick={()=>navigate("/register")}
          className="mt-1 font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
        >
          To Signup
        </button>
      </div>
    </div>
  </div>
);
}