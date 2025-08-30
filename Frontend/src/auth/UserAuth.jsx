import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/user";
import { Outlet, useNavigate } from "react-router-dom";
import api from "../config/axios";
import { initializeSocket } from "../socket/socket";

const UserAuth = () => {
  const { user, setUser } = useContext(UserContext);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const authenticateAndInitSocket = async () => {
      try {
        let currentUser = user;
        if (!user) {
          const res = await api.get("/api/users/profile");
          currentUser = res.data.user;
          setUser(currentUser);
        }

        initializeSocket();

        setReady(true);
      } catch (err) {
        navigate("/login");
      }
    };

    authenticateAndInitSocket();
  }, []);

  if (!ready) return <div>Loading...</div>; 

  return <Outlet />;
};

export default UserAuth;
