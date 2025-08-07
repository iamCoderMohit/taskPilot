import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setNeedsRefresh, setWeeklyTask } from "../features/weekSlice";
import { setMonthlyTasks } from "../features/monthSlice";
import { setFetchIndivdual } from "../features/editSlice";

interface WeeklyTask {
  day: string;
  tasks: any[];
}

interface TaskType {
  title: string;
  content: string;
  id: number;
  completed: boolean
}

interface IndividualTask {
  title: string;
  content: string;
  completed: boolean;
  createdAt: string;
  id: string;
}

// type Task = {};

export function useTask() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tasks, setTasks] = useState<TaskType[]>([]);
  // const [monthly, setMonthly] = useState<Array<Array<Task>>>([]);
  const [task, setTask] = useState<IndividualTask | null>(null);
  const weekly = useSelector((state: any) => state.weekTasks.weeklyTask);
  const monthly = useSelector((state: any) => state.monthTasks.monthlyTasks);
  const needsRefresh = useSelector(
    (state: any) => state.weekTasks.needsRefresh
  );

  const dispatch = useDispatch();

  const createTask = async (title: string, content: string) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post(
        "http://localhost:3000/api/v1/task/create",
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: localStorage.getItem("jwt"),
          },
        }
      );
    } catch (error) {
      setError("error creating the task");
    } finally {
      setLoading(false);
    }
  };

  const dailyTask = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get("http://localhost:3000/api/v1/track/daily", {
        headers: {
          Authorization: localStorage.getItem("jwt"),
        },
      });

      setTasks(res.data.tasks);
    } catch (error) {
      setError("Error fetching Blogs!!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      setError(null);
      try {
        if (needsRefresh || !weekly) {
          const res = await axios.get(
            "http://localhost:3000/api/v1/track/weekly",
            {
              headers: {
                Authorization: localStorage.getItem("jwt"),
              },
            }
          );

          dispatch(setWeeklyTask(res.data.tasks as WeeklyTask[]));
          dispatch(setNeedsRefresh(false));
        }
      } catch (error) {
        setError("error fetching tasks");
        return [];
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [needsRefresh]);

  // const weeklyTask = async (): Promise<WeeklyTask[] | undefined> => {
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     useEffect(() => {}, [needsRefresh, weekly]);
  //   } catch (error) {
  //   } finally {
  //   }
  // };

  const monthlyTask = async () => {
    setLoading(true);
    setError(null);

    try {
      // if(!monthly || monthly.length === 0){
      const res = await axios.get(
        "http://localhost:3000/api/v1/track/monthly",
        {
          headers: {
            Authorization: localStorage.getItem("jwt"),
          },
        }
      );
      dispatch(setMonthlyTasks(res.data.tasks));
      // }
    } catch (error) {
      setError("error fetching tasks");
    } finally {
      setLoading(false);
    }
  };

  const getIndividual = async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(`http://localhost:3000/api/v1/task/${id}`, {
        headers: {
          Authorization: localStorage.getItem("jwt"),
        },
      });


      setTask(res.data.task);
      dispatch(setFetchIndivdual(false))
    } catch (error) {
      setError("task not found");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    dailyTask,
    tasks,
    setError,
    // weeklyTask,
    createTask,
    monthly,
    monthlyTask,
    getIndividual,
    task,
  };
}
