import { useNavigate } from "react-router-dom"

interface MonthCardInput{
    tasks: number,
    week: number
}

function MonthCard({week, tasks}: MonthCardInput) {
  const navigate = useNavigate()
  return (
    <div className="cursor-pointer p-6"
    onClick={() => navigate(`/month/week/${week}`)}
    >
        <div className="flex items-center gap-5">
            <h1 className="text-white text-xl font-semibold">Week {week}</h1>
        </div>

        <div className="mt-4">
            <h1 className="text-xl text-gray-400">{tasks} task(s) from week {week}</h1>
        </div>
        <hr className="text-gray-500 mt-4" />
    </div>
  )
}

export default MonthCard