import { useNavigate } from "react-router-dom"
import CompleteCircle from "./CompleteCircle"

interface TaskInput{
  title: string,
  content: string,
  id: number,
  completed: boolean
}

function Task({title, content, id, completed}: TaskInput) {
  const navigate = useNavigate()

  return (
    <div className="cursor-pointer p-6"
    onClick={() => navigate(`/task/${id}`)}
    >
        <div className="flex items-center gap-5">
            <CompleteCircle color={completed ? "#75f542" : "red"} />
            <h1 className="text-white text-xl font-semibold">{title}</h1>
        </div>

        <div className="mt-4">
            <h1 className="text-xl text-gray-400">{content}</h1>
        </div>
        <hr className="text-gray-500 mt-4" />
    </div>
  )
}

export default Task