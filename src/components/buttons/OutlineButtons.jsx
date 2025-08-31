import React from 'react'

const OutlineButtons = () => {
    return (
        <div className='flex flex-col gap-2'>
            <button className='box-border hover:cursor-pointer bg-white hover:bg-gray-400 py-2 px-3 rounded-[5px] font-medium border-black border-2 hover:border-0'>
                Neutral
            </button>
            
            <button className='box-border hover:cursor-pointer bg-white text-blue-700 hover:bg-blue-700 py-2 px-3 rounded-[5px] hover:text-white font-medium border-blue-700 border-2 hover:border-0'>
                Primary
            </button>
            
            <button className='box-border hover:cursor-pointer bg-white hover:bg-amber-600 py-2 px-3 rounded-[5px] text-amber-600 hover:text-white font-medium border-amber-600 border-2 hover:border-0'>
                Secondary
            </button>
            
            <button className='box-border hover:cursor-pointer bg-white hover:bg-green-600 py-2 px-3 rounded-[5px] text-green-600 hover:text-white font-medium border-green-600 border-2 hover:border-0'>
                Success
            </button>
            
            <button className='box-border hover:cursor-pointer bg-white hover:bg-amber-400 py-2 px-3 rounded-[5px] text-amber-400 hover:text-white font-medium border-amber-400 border-2 hover:border-0'>
                Warning
            </button>
            
            <button className='box-border hover:cursor-pointer bg-white hover:bg-red-600 py-2 px-3 rounded-[5px] text-red-600 hover:text-white font-medium border-red-600 border-2 hover:border-0'>
                Danger
            </button>
        </div>
    )
}

export default OutlineButtons;