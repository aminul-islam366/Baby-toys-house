import React, { useContext, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import { toast } from "react-toastify";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Helmet } from "react-helmet-async";

const Loginpage = () => {
  const [show, setShow] = useState(false);
  const emailRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);

  const { handleGoogleUserFunc, handleLoginUserWithEmailPassFunc, user } =
    useContext(AuthContext);

  // Log In with Email Pass

  const handleUserWithEmaillPass = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    handleLoginUserWithEmailPassFunc(email, password)
      .then(() => {
        form.reset();
        toast.success("Login successfull !");
        navigate(location.state || "/");
      })
      .catch((error) => {
        // console.log(error.message);
        toast(error.message);
      });
  };

  // Login User With Google

  const handleUserGoogle = () => {
    handleGoogleUserFunc()
      .then(() => {
        toast.success("Login successfull !");
        navigate(location.state || "/");
      })
      .catch((error) => {
        // console.log(error.message);
        toast(error.message);
      });
  };

  // Password Forget Function

  const passwordForget = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    if (!email) {
      toast("please input your email");
      return;
    }
    navigate("/PasswordReset", { state: { email } });
  };

  return (
    <>
      <div className="login flex flex-col justify-between items-center min-h-screen bg-linear-to-b from-pink-100 to-pink-200">
        <Helmet>
          <title>Baby Toys | LogIn </title>
        </Helmet>
        <Header />
        <section>
          {user ? (
            <div className=" flex flex-col gap-8 justify-center items-center">
              <h2 className="font-bold text-5xl"> User Alredy Logged</h2>
              <Link
                to="/"
                className="btn bg-white text-pink-600 border-none hover:bg-pink-100 font-semibold text-lg rounded-full shadow-md transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="w-full max-w-[500px] md:min-w-[500px] mx-auto mt-10">
              <div className="card w-full max-w-md shadow-xl bg-white">
                <div className="card-body">
                  <h2 className="text-3xl font-bold text-center text-pink-600">
                    Login Your Account
                  </h2>

                  <div className="card-body">
                    <form onSubmit={handleUserWithEmaillPass}>
                      <fieldset className="fieldset">
                        {/* Email Input */}

                        <label className="label">Email</label>
                        <input
                          type="email"
                          className="input w-full"
                          ref={emailRef}
                          name="email"
                          placeholder="Your Email"
                          required
                        />

                        {/* Password Input*/}

                        <div className="relative">
                          <label className="label">Password</label>
                          <input
                            type={show ? "text" : "password"}
                            className="input w-full"
                            name="password"
                            placeholder="Your password"
                          />

                          <span
                            onClick={() => setShow(!show)}
                            className="absolute top-1/2 right-6 z-10 text-xl pointer-coarse:"
                          >
                            {show ? <IoIosEyeOff /> : <IoIosEye />}
                          </span>
                        </div>

                        <p className="text-xs">
                          <span
                            onClick={passwordForget}
                            className="text-pink-600 font-semibold cursor-pointer"
                          >
                            Forgot your password?
                          </span>
                        </p>

                        {/* Login Button */}

                        <button className="btn btn-outline mt-4 ">
                          Login Now
                        </button>
                      </fieldset>
                    </form>

                    <div className="divider">OR</div>

                    <button className="btn btn-outline w-full flex items-center justify-center gap-2 hover:bg-pink-50">
                      <FcGoogle size={22} />
                      <span
                        onClick={handleUserGoogle}
                        className="font-semibold"
                      >
                        Login with Google
                      </span>
                    </button>

                    <p className="text-center mt-4 text-sm">
                      Don't have an account?
                      <Link
                        to="/register"
                        className="text-pink-600 font-semibold"
                      >
                        Register
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
        <Footer />
      </div>
    </>
  );
};

export default Loginpage;
