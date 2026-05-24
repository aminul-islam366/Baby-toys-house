import React, { useContext } from "react";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import UserImg from "../assets/user.png";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const Profile = () => {
  const { user, updatedData, setUser, setLoading } = useContext(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photoURL.value;
    updatedData({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Details updated successfully");
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-11/12 max-w-5xl mx-auto mt-10 grid md:grid-cols-2 gap-6 bg-pink-50 rounded-xl p-6 shadow-md">
      <Helmet>
        <title>Profile </title>
      </Helmet>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
        <img
          src={user?.photoURL || UserImg}
          alt="Profile Image"
          className="w-32 h-32 rounded-full border-4 border-pink-300 object-cover mb-4"
        />
        <h2 className="text-2xl font-bold text-pink-600">
          {user?.displayName || "Unknown User"}
        </h2>

        <div className="mt-6 text-left w-full">
          <h3 className="font-semibold text-lg mb-2 text-pink-700">
            Account Details:
          </h3>
          <ul className="space-y-1 text-gray-700">
            <li>
              <span className="font-medium">Email:</span> {user?.email}
            </li>
            <li>
              <span className="font-medium">Verified:</span>{" "}
              {user?.emailVerified ? "Yes " : "No "}
            </li>
            <li>
              <span className="font-medium">UID:</span>
              {user?.uid?.slice(0, 10)}
              ...
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-2xl font-bold text-pink-600 mb-4">
          Update Your Profile
        </h3>
        <form onSubmit={handleUpdate} className="space-y-4">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              className="input w-full"
              name="name"
              placeholder="Your Name"
            />
            <label className="label">Photo</label>
            <input
              type="text"
              className="input w-full"
              name="photoURL"
              placeholder="Your Photo Url"
            />
            <button
              type="submit"
              className="btn bg-pink-500 hover:bg-pink-600 text-white w-full"
            >
              Save Changes
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Profile;
