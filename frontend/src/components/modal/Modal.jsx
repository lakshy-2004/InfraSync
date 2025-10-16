import React, { useContext } from "react";
import { LoginContext } from "../../context/LoginContex";
import { useNavigate } from "react-router-dom";

const Modal = () => {
  const { modalOpen, setmodalOpen, setUserLogin } = useContext(LoginContext);
  const navigate = useNavigate();

  if (!modalOpen) return null;

  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    setUserLogin(false);
    setmodalOpen(false);
    navigate("/signin");
  };

  const handleCancel = () => {
    setmodalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center 
                 bg-black/60 backdrop-blur-md z-50"
    >
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl w-80 transform transition-all scale-100">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3 text-center">
          Confirm Logout
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
          Are you sure you want to log out?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleCancel}
            className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 dark:bg-white dark:hover:bg-white-500 transition transform hover:scale-105"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmLogout}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition transform hover:scale-105"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
