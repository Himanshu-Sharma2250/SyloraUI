import React from 'react'

const SoftButtons = () => {
    return (
        <div className='flex flex-col gap-2'>
            <button className='hover:cursor-pointer bg-gray-300 py-2 px-3 rounded-[5px] font-medium '>
                Neutral
            </button>
            
            <button className='hover:cursor-pointer bg-gray-300 text-blue-700 hover:bg-blue-700 py-2 px-3 rounded-[5px] hover:text-white font-medium'>
                Primary
            </button>
            
            <button className='hover:cursor-pointer bg-gray-300 hover:bg-amber-600 py-2 px-3 rounded-[5px] text-amber-600 hover:text-white font-medium'>
                Secondary
            </button>
            
            <button className='hover:cursor-pointer bg-gray-300 hover:bg-green-600 py-2 px-3 rounded-[5px] text-green-600 hover:text-white font-medium'>
                Success
            </button>
            
            <button className='hover:cursor-pointer bg-gray-300 hover:bg-amber-400 py-2 px-3 rounded-[5px] text-amber-400 hover:text-white font-medium'>
                Warning
            </button>
            
            <button className='hover:cursor-pointer bg-gray-300 hover:bg-red-600 py-2 px-3 rounded-[5px] text-red-600 hover:text-white font-medium'>
                Danger
            </button>
        </div>
    )
}

export default SoftButtons;