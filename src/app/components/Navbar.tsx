import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-teal-600 text-white p-4 flex justify-center gap-8 shadow-md">
      <Link href="/" className="hover:text-yellow-300">Home</Link>
      <Link href="/about" className="hover:text-yellow-300">About</Link>
      <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
    </nav>
  );
};

export default Navbar;