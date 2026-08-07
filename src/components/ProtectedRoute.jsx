import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(
          `${API}/api/v1/user/checkauth`, 
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true, 
          },
        );
        if (res?.data?.success) {
          return children;
        } else {
          alert("Login First!!");
          navigate("/");
        }
      } catch (err) {
        console.log("Login Error:", err);
      }
    };
    checkAuth();
  }, []);
}
