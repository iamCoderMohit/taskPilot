import { useSelector } from "react-redux"
import { useSearch } from "../hooks/useSearch"
import { RxCross2 } from "react-icons/rx"
import Task from "./Task"


function SearchResult({setShowResult}: {setShowResult: React.Dispatch<React.SetStateAction<boolean>>}) {
    const query = useSelector((state: any) => state.searchTask.searchQuery)
    const monthTasks = useSelector((state: any) => state.monthTasks.monthlyTasks)

    const filteredTasks = useSearch(monthTasks, query)
    console.log(filteredTasks)
  return (
    <div>
        {/* <Blur /> */}
        <div className="w-1/2 absolute max-h-[70vh] bg-gray-900 rounded-md top-15 z-20  left-1/2 -translate-x-1/2 overflow-y-scroll">
        <div className="absolute right-2 top-2 text-white text-2xl cursor-pointer"
        onClick={() => setShowResult(false)}
        >
            <RxCross2 />
        </div>

        {filteredTasks.map((task: any) => (
            <Task completed={task.completed} content={task.content} id={task.id} title={task.title} />
        ))}
    </div>
    </div>
  )
}

export default SearchResult