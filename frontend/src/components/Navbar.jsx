import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

  return (
    <nav className="bg-pink-600 p-4 text-white flex items-center justify-between">

      <Link to="/" className="text-xl font-bold">
        SafeHer - Women Safety Platform
      </Link>

      <div className="flex items-center gap-5">

        <p className="text-sm">
          Your Safety, Our Priority
        </p>

        <Link to="/login" className="p-2 rounded-md hover:bg-pink-700">
          Login
        </Link>

        <Link to="/register" className="p-2 rounded-md hover:bg-pink-700">
          Register
        </Link>

      </div>

    </nav>
  )
}

export default Navbar
