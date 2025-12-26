import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          E-Shop
        </Link>
        <nav>
          <Link to="/" className="mr-4 hover:underline">
            Accueil
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
