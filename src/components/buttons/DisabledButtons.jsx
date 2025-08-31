import React, { useEffect } from 'react'

const DisabledButtons = () => {
    return (
        <div>
            <button className='text-gray-500 bg-gray-400 py-2 px-3 rounded-[5px]' disabled>Disabled</button>
        </div>
    )
}

export default DisabledButtons;