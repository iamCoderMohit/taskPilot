import { useParams } from "react-router-dom";
import { useTask } from "../hooks/useTask";
import { useEffect, useState } from "react";
import AppBar from "../components/AppBar";
import Button from "../components/Button";
import { MdDelete, MdModeEdit } from "react-icons/md";
import Edit from "../components/Edit";
import { useDispatch, useSelector } from "react-redux";
import ConfirmMsg from "../components/ConfirmMsg";
import { useEdit } from "../hooks/useEdit";
import ErrorToast from "../components/ErrorToast";
import { setFetchIndivdual } from "../features/editSlice";
import { setNeedsRefresh } from "../features/weekSlice";

function Task() {
  const { id } = useParams();
  const { getIndividual, task } = useTask();
  const [showEdit, setShowEdit] = useState(false);
  const [confirmMsg, setConfirmMsg] = useState(false);
  const fetchIndividual = useSelector(
    (state: any) => state.editTasks.fetchIndividual
  );
  const dispatch = useDispatch();

  const { deleteTask, loading, error, setError, toggleComplete } = useEdit();

  useEffect(() => {
    const fetchTask = async () => {
      await getIndividual(Number(id));
    };
    fetchTask();
  }, [fetchIndividual]);

  if (!task || !id) {
    return <div>task not found</div>;
  }

  const handleToggle = async () => {
    await toggleComplete(id);
    dispatch(setFetchIndivdual(true));
    dispatch(setNeedsRefresh(true))
  };

  return (
    <div>
      {showEdit ? (
        <Edit
          id={id}
          setShowEdit={setShowEdit}
          currTitle={task.title}
          currContent={task.content}
        />
      ) : null}
      {confirmMsg ? (
        <ConfirmMsg
          btnLogo={<MdDelete />}
          btnText="Delete"
          text="Are you sure you want to delete?"
          setConfirm={setConfirmMsg}
          id={task.id}
          execFn={deleteTask}
          loading={loading}
          error={error}
          setError={setError}
        />
      ) : null}
      {error ? <ErrorToast errorMsg={error} setShowError={setError} /> : null}
      <AppBar />
      <div className="relative min-h-[70vh] w-1/3  left-1/2 -translate-x-1/2 flex flex-col justify-center gap-5">
        <h1 className="text-white text-3xl font-semibold">{task.title}</h1>
        <p className="text-gray-500 text-xl">Description : {task.content}</p>

        {task.completed ? (
          <div className="text-white flex items-center gap-3">
            <p className="text-lg">this task is completed : </p>
            <button
              onClick={handleToggle}
              className="bg-red-600 px-2 rounded-lg text-black font-semibold cursor-pointer"
            >
              {loading ? (
                <div role="status">
                  <svg
                    aria-hidden="true"
                    className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="currentColor"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentFill"
                    />
                  </svg>
                </div>
              ) : (
                "Mark as Uncomplete"
              )}
            </button>
          </div>
        ) : (
          <div className="text-white flex items-center gap-3">
            <p className="text-lg">this task isn't completed yet : </p>
            <button
              onClick={handleToggle}
              className="bg-green-600 px-2 rounded-lg text-black font-semibold cursor-pointer"
            >
              {loading ? (
                <div role="status">
                  <svg
                    aria-hidden="true"
                    className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="currentColor"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentFill"
                    />
                  </svg>
                </div>
              ) : (
                "Mark as Complete"
              )}
            </button>
          </div>
        )}

        <div className="flex items-center gap-5 self-end">
          <div onClick={() => setShowEdit((prev) => !prev)}>
            <Button color="green" text="Edit" icon={<MdModeEdit />} />
          </div>
          <div onClick={() => setConfirmMsg((prev) => !prev)}>
            <Button color="Red" text="Delete" icon={<MdDelete />} />
          </div>
        </div>

        <p className="text-white bg-gray-900 p-2 w-fit rounded-md self-end">
          Created At : {task.createdAt.slice(0, 10)}
        </p>
      </div>
    </div>
  );
}

export default Task;