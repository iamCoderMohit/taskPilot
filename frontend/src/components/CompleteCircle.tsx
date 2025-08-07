interface circleInput{
  color: string
}

function CompleteCircle({color}: circleInput) {
  return (
    <div className="w-4 h-4 rounded-full bg-[#1e1b4b] shadow-[0_0_25px_5px_rgba(99,102,241,0.7)]" style={{backgroundColor: color}}></div>
  )
}

export default CompleteCircle