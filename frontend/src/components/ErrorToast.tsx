import type React from "react"
import { RxCross2 } from "react-icons/rx"

interface ToastProps{
    errorMsg: string | null,
    setShowError: React.Dispatch<React.SetStateAction<string | null>>,
}

function ErrorToast({errorMsg, setShowError}: ToastProps) {
  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 bg-red-700 p-4 min-w-50 top-3">
        <RxCross2 className="absolute right-0 top-0 cursor-pointer text-xl font-bold"
        onClick={() => setShowError(null)}
        />
        <h1 className="text-center font-semibold">Error</h1>
        <h1 className="text-center font-semibold">{errorMsg}</h1>
    </div>
  )
}

export default ErrorToast