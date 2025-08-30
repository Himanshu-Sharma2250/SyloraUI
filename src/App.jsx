import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NormalButton from './components/buttons/NormalButton'

function App() {

    return (
      <>
        <div className='flex justify-center items-center m-auto bg-amber-400 h-50'>
            <NormalButton/>
        </div>
      </>
    )
}

export default App
