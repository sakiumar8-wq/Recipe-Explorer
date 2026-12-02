import React from "react";
import { Link } from "react-router-dom";

const CTA = ({ text, onClick }) => {
  return (
    <Link
      to={"/explore"}
      onClick={onClick}
      className="w-full py-2.5 px-5 bg-primary-accent text-center rounded-xl text-white font-semibold  hover:bg-[#314034] text-sm transition-colors focus:outline-primary-accent"
    >
      {text}
    </Link>
  );
};

export default CTA;
