import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setIsLoggedin, setUserInfo } from "../features/userSlice";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signup = async (email: string, username: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post("http://localhost:3000/api/v1/user/signup", {
        email,
        password,
        username,
      });

      localStorage.setItem("jwt", res.data.user);

      const userInfo = await axios.get("http://localhost:3000/api/v1/user/me", {
        headers: {
          Authorization: localStorage.getItem("jwt"),
        },
      });

      dispatch(setUserInfo(userInfo.data.user));
      dispatch(setIsLoggedin(true));
      navigate("/tasks");
    } catch (error) {
      setError("user already exists");
    } finally {
      setLoading(false);
    }
  };

  const signin = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post("http://localhost:3000/api/v1/user/signin", {
        email,
        password,
      });

      localStorage.setItem("jwt", res.data.token);

      const userInfo = await axios.get("http://localhost:3000/api/v1/user/me", {
        headers: {
          Authorization: localStorage.getItem("jwt"),
        },
      });

      dispatch(setUserInfo(userInfo.data.user));
      dispatch(setIsLoggedin(true));
      navigate("/tasks");
    } catch (error) {
      setError("user does not exist or invalid credentials!!");
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error, setError, signin };
}
