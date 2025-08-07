import type React from "react";
import { RxCross1 } from "react-icons/rx";
import Button from "./Button";
import { useState } from "react";
import { useEdit } from "../hooks/useEdit";
import { useDispatch } from "react-redux";
import { setFetchIndivdual } from "../features/editSlice";
import ErrorToast from "./ErrorToast";
import Blur from "./Blur";

interface EditProps {
  id: string;
  setShowEdit: React.Dispatch<React.SetStateAction<boolean>>;
  currTitle: string;
  currContent: string;
}

function Edit({ id, setShowEdit, currTitle, currContent }: EditProps) {
  const [newTitle, setNewTitle] = useState(currTitle);
  const [newContent, setNewContent] = useState(currContent);
  const { editTask, loading, error, setError } = useEdit();
  const dispatch = useDispatch();

  const handleUpdate = async () => {
    await editTask(id, newTitle, newContent, setShowEdit);
    dispatch(setFetchIndivdual(true));
  };

  return (
    <div>
      <Blur setConfirm={setShowEdit} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-110 w-130 bg-gray-900 z-10 rounded-md">
      {error ? <ErrorToast errorMsg={error} setShowError={setError} /> : null}
      <div
        className="absolute text-2xl cursor-pointer text-white right-5 top-5 z-1"
        onClick={() => setShowEdit(false)}
      >
        <RxCross1 />
      </div>

      <div className="w-lg flex flex-col gap-4 absolute left-1/2 -translate-x-1/2 top-2">
        <input
          value={newTitle}
          type="text"
          className="focus:outline-none text-white p-4 text-2xl font-semibold"
          placeholder="title for task..."
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <textarea
          value={newContent}
          name=""
          id=""
          className="border border-[#363535] rounded-xl text-white p-4 text-2xl"
          rows={8}
          placeholder="elaborate you task"
          onChange={(e) => setNewContent(e.target.value)}
        ></textarea>
        <div onClick={handleUpdate}>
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
            <Button color="#8334eb" text="Update" />
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

export default Edit;
