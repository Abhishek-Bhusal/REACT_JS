import React, { useState } from "react";

const Header = ({ data }) => {



  const name = data ? data.name : 'Admn';

  const logout = ()=> {
    localStorage.setItem('loggedInUser', '')
    window.location.reload()
  }

  return (
    <header className="w-full  shadow-md py-6 px-9 flex items-center justify-between">

      <div className="text-gray-200">
        <p className="text-lg font-medium flex items-center">
          Hello <span className="ml-1"></span>,
        </p>
        <p className="text-xl font-semibold -mt-1">{name} 👋</p>
      </div>


      <button
        className="bg-linear-to-r from-purple-600 to-pink-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:from-purple-700 hover:to-pink-600 transition duration-300"
        onClick={logout}
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
