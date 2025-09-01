import {Loader2} from "lucide-react"

const LoadingButtons = () => {
    return (
        <div className="flex gap-2">
            <button className="px-2 py-1 cursor-pointer bg-white rounded-2xl">
                <Loader2 className="animate-spin w-5"/>
            </button>
            
            <button className="px-2 py-1 cursor-pointer bg-white rounded-2xl">
                <span className="flex gap-2">
                    <Loader2 className="animate-spin w-5"/>
                    Loading...
                </span>
            </button>
        </div>
    )
}

export default LoadingButtons;