import type { ReactElement } from "react"

interface ButtonProps{
    color: string,
    text: string,
    icon?: ReactElement
}


function Button({color, text, icon} : ButtonProps) {
  return (
    <button style={{backgroundColor: color}} className="text-white px-3 py-1 rounded-md font-semibold flex items-center justify-center gap-3 cursor-pointer">
        {text}
        {icon}
    </button>
  )
}

export default Button