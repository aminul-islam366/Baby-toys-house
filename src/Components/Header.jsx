import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import UserImg from "../assets/user.png";

const Header = () => {
  const { user, setUser, logOutUserFunc, loading } = useContext(AuthContext);

  const logOutUser = () => {
    logOutUserFunc()
      .then(() => {
        setUser(null);
        toast.success("Log Out Successfull !");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/profile">Profile</NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/orders">Orders</NavLink>
        </li>
      )}

      <li>
        <NavLink to="/about">About</NavLink>
      </li>
    </>
  );
  return (
    <div className="shadow-sm w-full bg-base-100 ">
      <div className="navbar  mx-auto w-11/12 ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link to="/" className="text-2xl font-bold text-secondary">
            Kids'Toys
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {loading ? (
            <span className="loading loading-spinner loading-xl"></span>
          ) : user ? (
            <div className="flex items-center gap-4">
              <div className="userInfo relative group transition-all">
                <img
                  className="w-13 h-13 object-cover cursor-pointer rounded-full"
                  src={user.photoURL || UserImg}
                  alt="hey I'm john"
                />
                <h2 className="text-lg absolute font-bold border-2 border-base-200 p-2 px-5 rounded-lg z-10 hidden shadow-sm mt-2 group-hover:block">
                  {user.displayName || "John"}
                </h2>
              </div>
              <button onClick={logOutUser} className="btn">
                Log Out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn">
              Login Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
