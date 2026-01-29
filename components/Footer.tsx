import React from "react";

export const Footer = () => {
  return (
    <footer className="py-8 bg-black text-white text-center">
      <div className="container-custom">
        <p className="text-sm font-mono opacity-50">
          &copy; {new Date().getFullYear()} FOSA. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
