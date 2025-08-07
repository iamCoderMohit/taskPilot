import { useSelector } from "react-redux"
import AppBar from "../components/AppBar"
import { useParams } from "react-router-dom"
import Task from "../components/Task"

function Months() {
    const {day} = useParams()
    const monthly = useSelector((state: any) => state.monthTasks.monthlyTasks)

    if(day === undefined) return null;
  return (
    <div>
        <AppBar />

        <div className="w-1/2 relative min-h-[70vh]  left-1/2 -translate-x-1/2">
            {monthly[day].map((task: any) => (
            <Task content={task.content} title={task.title} id={task.id} completed={task.completed} />
        ))}
        </div>
    </div>
  )
}


export default Months