import {Loader} from "lucide-react"

const LoadingButtons = () => {
    return (
        <div>
            <button>
                <Loader className="animate-spin w-5"/>
            </button>
        </div>
    )
}

export default LoadingButtons;