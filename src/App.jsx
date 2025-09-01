import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NormalButton from './components/buttons/NormalButton'
import ColorButtons from './components/buttons/ColorButtons'
import SoftButtons from './components/buttons/SoftButtons'
import OutlineButtons from './components/buttons/OutlineButtons'
import DisabledButtons from './components/buttons/DisabledButtons'
import CircleButtons from './components/buttons/CircleButtons'
import LoadingButtons from './components/buttons/LoadingButtons'
import LoginButtons from './components/buttons/LoginButtons'

function App() {

    return (
      <>
        <div className='flex justify-center items-center m-auto bg-blue-900 h-100'>
            <LoginButtons/>
        </div>
      </>
    )
}

export default App
