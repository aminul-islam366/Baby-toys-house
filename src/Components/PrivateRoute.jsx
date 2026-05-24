import React, { useContext } from "react";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import { Navigate, useLocation } from "react-router-dom";
import Loader from "./Loader";

const PrivateRoute = ({ children }) => {
  const location = useLocation();

  const { user, loading } = useContext(AuthContext);
  if (loading) return <Loader />;
  if (user) {
    return children;
  }

  return <Navigate to="/login" state={location.pathname}></Navigate>;
};

export default PrivateRoute;
