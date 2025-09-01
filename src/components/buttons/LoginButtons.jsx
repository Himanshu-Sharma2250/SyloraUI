import {Mail, Github, Facebook} from 'lucide-react'
import google from "../../../public/google_icon.svg"

const LoginButtons = () => {
    return (
        <div className='flex flex-col justify-center gap-2'>
            <button className='flex gap-1 items-center bg-white py-1 px-3 rounded-xs cursor-pointer font-mono border-[1px] border-b-gray-200'>
                <Mail className='w-5'/>
                Login with Email
            </button>
            
            <button className='flex gap-1 items-center bg-white py-1 px-3 rounded-xs cursor-pointer font-mono border-[1px] border-b-gray-200'>
                <img src={google} alt="" className='w-5' />
                Login with Google
            </button>
            
            <button className='flex gap-1 items-center bg-white py-1 px-3 rounded-xs cursor-pointer font-mono border-[1px] border-b-gray-200'>
                <Github className='w-5' />
                Login with Github
            </button>
            
            <button className='flex gap-1 items-center bg-white py-1 px-3 rounded-xs cursor-pointer font-mono border-[1px] border-b-gray-200'>
                <Facebook className='w-5' />
                Login with Facebook
            </button>
        </div>
    )
}

export default LoginButtons;