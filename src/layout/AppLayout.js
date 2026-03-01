import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Home from "../pages/Home";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4">
        <Home />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
