import React from 'react'

const Header = () => {
  return (
    <div className='w-full px-6 py-4 flex items-center justify-between bg-gray-700 text-white'>
        <h1 className='font-roboto'>DiscogTracker.</h1>
        <div className='flex pr-10'>
            <ul className='flex gap-19'>
                <li className='inline'>
                    <a href="./addalbum/">Add Album</a>
                </li>
                <li className='inline'>Link2</li>
            </ul>
        </div>
    </div>
  )
}

export default Header