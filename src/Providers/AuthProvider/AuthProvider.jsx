import React, { useEffect, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../Firebase/firebase.config";
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  // State for user and loading

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register With Email Pass

  const handleCreateUserFunc = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Register / login with Google

  const handleGoogleUserFunc = () => {
    return signInWithPopup(auth, googleProvider);
  };

  // Login With Email pass

  const handleLoginUserWithEmailPassFunc = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logOutUserFunc = () => {
    return signOut(auth);
  };

  const passwordResetFunc = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // User State Tracking onAuthStateChanged

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // user Profile Updated
  const updatedData = (updateUserProfile) => {
    return updateProfile(auth.currentUser, updateUserProfile);
  };

  const userInfo = {
    handleCreateUserFunc,
    handleGoogleUserFunc,
    handleLoginUserWithEmailPassFunc,
    logOutUserFunc,
    user,
    loading,
    passwordResetFunc,
    updatedData,
  };

  return (
    <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
