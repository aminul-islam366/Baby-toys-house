import { createBrowserRouter } from "react-router-dom";
import Root from "../Layouts/Root";
import AboutUs from "../Pages/AboutUs";
import Homepage from "../Pages/Homepage";
import DetailsPage from "../Pages/DetailsPage";
import Register from "../Pages/Register";
import Loginpage from "../Pages/Loginpage";
import Profile from "../Pages/ProfilePage";
import ErrorPage from "../Pages/Error";
import PrivateRoute from "../Components/PrivateRoute";
import PasswordReset from "../Components/PasswordReset";
import TermAndCondition from "../Pages/Term";
import Privacy from "../Pages/Privacy";
import Orders from "../Pages/Orders";
import Loader from "../Components/Loader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Loader />,
    children: [
      {
        index: true,
        element: <Homepage />,
        loader: () => fetch("/toys.json"),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/term",
        element: <TermAndCondition />,
      },
      {
        path: "/privacy",
        element: <Privacy />,
      },
    ],
  },
  {
    path: "/product/:id",
    element: (
      <PrivateRoute>
        <DetailsPage />
      </PrivateRoute>
    ),
    loader: () => fetch("/toys.json"),
    errorElement: <ErrorPage />,
  },

  {
    path: "/Register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Loginpage />,
  },
  {
    path: "/PasswordReset",
    element: <PasswordReset />,
  },

  {
    path: "/orders",
    element: (
      <PrivateRoute>
        <Orders />
      </PrivateRoute>
    ),
  },
]);
