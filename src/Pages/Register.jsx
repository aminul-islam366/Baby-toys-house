import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import { toast } from "react-toastify";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Helmet } from "react-helmet-async";

const Register = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])[A-Za-z\d!@#$%^&*()_+\-={}[\]:;"'<>,.?/~`|\\]{6,}$/;
  const {
    handleCreateUserFunc,
    handleGoogleUserFunc,
    updatedData,
    logOutUserFunc,
  } = useContext(AuthContext);

  const handleRegisterUserForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photoURL.value;
    const email = form.email.value;
    const password = form.password.value;
    if (!passwordRegex.test(password)) {
      return toast.error(
        <p>
          Password Need more then 6 and include uppercase, lowercase, and a
          number.
        </p>
      );
    }
    // Create User With Gmail Pass

    handleCreateUserFunc(email, password)
      .then(() => {
        updatedData({ displayName: name, photoURL: photo })
          .then(() => {
            toast.success("account successfully created !");

            logOutUserFunc()
              .then(() => {
                navigate("/login");
              })
              .catch((error) => {
                // console.log(error);
                toast.error(error.message);
              });
          })

          .catch((error) => {
            // console.log(error);
            // console.log(setUser(res.user));
            toast.error(error.message);
          });
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  // Create User With Google

  const handleUserGoogle = () => {
    handleGoogleUserFunc()
      .then(() => {
        // console.log(res.user);
        toast.success("account successfully created !");
        navigate("/");
      })
      .catch((error) => {
        // console.log(error.message);
        toast.error(error.message);
      });
  };
  return (
    <>
      <div className="login bg-linear-to-b from-pink-100 to-pink-200 flex flex-col justify-between min-h-screen">
        <Helmet>
          <title>Baby Toys | Register </title>
        </Helmet>

        <Header />

        <div className="w-full max-w-[500px] md:min-w-[500px] mx-auto mt-10">
          <div className="card w-full shadow-xl bg-white">
            <div className="card-body">
              <h2 className="text-3xl font-bold text-center text-pink-600">
                Create Account
              </h2>
              <div className="card-body">
                <form onSubmit={handleRegisterUserForm}>
                  <fieldset className="fieldset">
                    {/* Name Input*/}

                    <label className="label">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      className="input w-full"
                      placeholder="Your Name"
                    />

                    {/* Photo URL  */}

                    <label className="label">Photo URL</label>
                    <input
                      type="text"
                      className="input w-full"
                      name="photoURL"
                      placeholder="Photo URL"
                    />

                    {/* Email Input */}

                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input w-full"
                      name="email"
                      placeholder="Your Email"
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
                        className="absolute top-1/2 right-6 z-10 text-xl cursor-pointer"
                      >
                        {show ? <IoIosEyeOff /> : <IoIosEye />}
                      </span>
                    </div>

                    {/* Register Button */}

                    <button className="btn btn-outline mt-4 ">
                      Register Now
                    </button>

                    <div className="divider">OR</div>
                  </fieldset>
                </form>
                <button className="btn btn-outline w-full flex items-center justify-center gap-2 hover:bg-pink-50">
                  <FcGoogle size={22} />
                  <span onClick={handleUserGoogle} className="font-semibold">
                    Register with Google
                  </span>
                </button>
                <p className="text-center mt-4 text-sm">
                  Already have an account?
                  <Link to="/login" className="text-pink-600 font-semibold">
                    Login
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Register;
