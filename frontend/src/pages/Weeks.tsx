import { useParams } from "react-router-dom"
import AppBar from "../components/AppBar"
import { useSelector } from "react-redux"
import Task from "../components/Task"

function Weeks() {
    const {day} = useParams()
    const allTasks = useSelector((state: any) => state.weekTasks.weeklyTask)

    // const needsRefresh = useSelector((state: any) => state.weeklyTasks.needsRefresh)

  return (
    <div>
        <AppBar />

       <div className="w-1/2 relative min-h-[70vh]  left-1/2 -translate-x-1/2">
         {allTasks[Number(day)].tasks.map((task: any) => (
          <div>
            <Task content={task.content} title={task.title} id={task.id} completed={task.completed} />
            </div>
        ))}
       </div>
    </div>
  )
}

export default Weeks