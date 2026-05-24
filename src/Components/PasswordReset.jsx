import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../Providers/AuthContext/AuthContext";

const ForgetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { passwordResetFunc } = useContext(AuthContext);

  // 🔹 Get email from login page (if available)
  const [email, setEmail] = useState(location.state?.email || "");

  const handleResetPassword = (e) => {
    e.preventDefault();
    passwordResetFunc(email)
      .then(() => {
        alert("Please Check your Email  to Ress Password");
        window.location.href = "https://mail.google.com";
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-100 to-pink-50 flex items-center justify-center p-5">
      <div className="flex flex-col gap-5">
        <h2 className="text-3xl font-bold text-center text-blue-700">
          Forgot Password 🔑
        </h2>
        <p className="text-center text-gray-600">
          Enter your registered email address. <br />
          We’ll help you reset your password.
        </p>

        <form onSubmit={handleResetPassword}>
          <label className="label">Your Email</label>
          <input
            type="email"
            className="input w-full"
            name="email"
            placeholder="Your Email"
            defaultValue={email}
          />

          <button
            type="submit"
            className="btn btn-primary w-full mt-2 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            Reset Password
          </button>
        </form>

        <div className="text-center">
          <button
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:underline"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
