import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setFetchIndivdual } from "../features/editSlice";
import { useNavigate } from "react-router-dom";

export function useEdit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>("");
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const editTask = async (id: string, title: string, content: string, setShowEdit: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    setError(null);
    try {
      await axios.put(
        `http://localhost:3000/api/v1/task/update/${id}`,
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
      dispatch(setFetchIndivdual(false))
      setShowEdit(false)
    } catch (error) {
      setError("Error updating the task!!");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    setLoading(true)
    setError(null)
    try {
      await axios.delete(`http://localhost:3000/api/v1/task/delete/${id}`, {
        headers: {
          Authorization: localStorage.getItem('jwt')
        }
      })
      navigate('/tasks')
    } catch (error) {
      setError("error deleting task")
    } finally{
      setLoading(false)
    }
  }

  const toggleComplete = async (id: string) => {
    setLoading(true)
    setError(null)
    try {
      await axios.put(`http://localhost:3000/api/v1/task/${id}`,{
        
      }, {
        headers: {
          Authorization: localStorage.getItem('jwt')
        }
      })
    } catch (error) {
      setError("error updating task")
    } finally{
      setLoading(false)
    }
  }

  return { editTask, error, loading, setError, deleteTask, toggleComplete };
}
