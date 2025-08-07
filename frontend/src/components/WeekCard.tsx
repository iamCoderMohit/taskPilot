import { useNavigate } from "react-router-dom"

interface WeekCardInput{
    day: string,
    tasks: number,
    dayIndex: number
}

function WeekCard({day, tasks, dayIndex}: WeekCardInput) {
  const navigate = useNavigate()
  return (
    <div className="cursor-pointer p-6"
    onClick={() => navigate(`/week/${dayIndex}`)}
    >
        <div className="flex items-center gap-5">
            <h1 className="text-white text-xl font-semibold">{day}</h1>
        </div>

        <div className="mt-4">
            <h1 className="text-xl text-gray-400">{tasks} task(s) from {day}</h1>
        </div>
        <hr className="text-gray-500 mt-4" />
    </div>
  )
}

export default WeekCard