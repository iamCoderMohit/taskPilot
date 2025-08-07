import { RxCross1 } from "react-icons/rx";
import Blur from "./Blur";
import type React from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Button";
import { IoIosLogOut } from "react-icons/io";
import { useState } from "react";
import ConfirmMsg from "./ConfirmMsg";
import { useNavigate } from "react-router-dom";
import { setIsLoggedin } from "../features/userSlice";

interface InfoInput {
  setShowInfo: React.Dispatch<React.SetStateAction<boolean>>;
}

function MyInfo({ setShowInfo }: InfoInput) {
  const userInfo = useSelector((state: any) => state.userInfo.userInfo);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const execFn = () => {
    localStorage.clear();
    dispatch(setIsLoggedin(false))
    navigate('/')
  };
  return (
    <div>
      <Blur setConfirm={setShowInfo} />
      {showConfirm ? (
        <div>
          <ConfirmMsg
            btnLogo={<IoIosLogOut />}
            btnText="Log Out"
            setConfirm={setShowInfo}
            text="Are you sure, you want to Log Out?"
            execLogout={execFn}
          />

        </div>
      ) : null}
      <div className="absolute w-80 h-40 bg-gray-900 rounded-md p-3 z-20 top-13 right-5 flex  flex-col justify-center">
        <div
          className="absolute top-5 z-20 right-5 cursor-pointer text-white text-xl"
          onClick={() => setShowInfo(false)}
        >
          <RxCross1 />
        </div>
        <h1 className="text-white font-bold text-xl">User Info</h1>
        <div className="mt-4">
          <h1 className="text-white font-semibold text-lg">
            username : {userInfo.username}
          </h1>
          <h1 className="text-white font-semibold text-lg">
            email : {userInfo.email}
          </h1>
        </div>

        <div
          className="self-end mt-3"
          onClick={() => setShowConfirm((prev) => !prev)}
        >
          <Button color="red" text="Log Out" icon={<IoIosLogOut />} />
        </div>
      </div>
    </div>
  );
}

export default MyInfo;
