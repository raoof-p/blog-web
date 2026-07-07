import React from 'react'
import { Button } from '@nextui-org/button'
export const NavBar = () => {
  return (
   
 <nav className="bg-white border-gray-200 dark:bg-gray-900  px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-2xl font-bold">Blog Web</h1>

      {/* Links */}
      <ul className="flex gap-6">
        <li>
          <Button variant="secondary">Add Blog</Button>
        </li>
       
      </ul>
    </nav>

  )
}
