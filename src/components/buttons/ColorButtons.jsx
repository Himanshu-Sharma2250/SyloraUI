import React from 'react'

const ColorButtons = () => {
    return (
        <div className='flex flex-col gap-2'>
            <button className='hover:cursor-pointer bg-white py-2 px-3 rounded-[5px] font-medium'>
                Neutral
            </button>
            
            <button className='hover:cursor-pointer bg-blue-700 py-2 px-3 rounded-[5px] text-white font-medium'>
                Primary
            </button>
            
            <button className='hover:cursor-pointer bg-amber-600 py-2 px-3 rounded-[5px] text-white font-medium'>
                Secondary
            </button>
            
            <button className='hover:cursor-pointer bg-green-600 py-2 px-3 rounded-[5px] text-white font-medium'>
                Success
            </button>
            
            <button className='hover:cursor-pointer bg-amber-400 py-2 px-3 rounded-[5px] text-white font-medium'>
                Warning
            </button>
            
            <button className='hover:cursor-pointer bg-red-600 py-2 px-3 rounded-[5px] text-white font-medium'>
                Danger
            </button>
        </div>
    )
}

export default ColorButtons;