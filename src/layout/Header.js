import React from "react";

const Header = () => {
  return (
    <header className="w-full max-w-7xl mx-auto border-b border-gray-200 font-sans">
      <div className="flex justify-between p-4">
        <div className="cursor-pointer">
          <h1 className="font-bold">Redux Toolkit</h1>
        </div>
        <nav>
          <ul className="flex gap-8">
            <li className="cursor-pointer">About</li>
            <li className="cursor-pointer">Login</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
