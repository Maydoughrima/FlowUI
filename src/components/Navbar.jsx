import Logo from "../assets/Logo.png";
import { NavLink } from "react-router-dom";
import Button from "./Button";
import { TbMenu } from "react-icons/tb";
import { IoClose } from "react-icons/io5";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // map links
  const navLinks = [
    { label: "Products", to: "/" },
    { label: "Features", to: "/" },
    { label: "Workflow", to: "/" },
    { label: "Pricing", to: "/" },
    { label: "Reviews", to: "/" },
    { label: "Contact", to: "/" },
  ];
  return (
    <>
      <nav className="w-full">
        {/* wrapper */}
        <div className="flex items-center justify-between w-full border-b border-border py-4 px-6 md:px-16">
          {/* logo */}
          <div className="flex gap-2 items-center">
            <img src={Logo} alt="Logo" className="w-10 h-10 md:w-15 md:h-15" />
          </div>

          {/* links */}
          <ul className="hidden lg:flex gap-[15px]">
            {navLinks.map((link) => (
              <NavLink
                to={link.to}
                className="
            font-body
            text-body
            text-text-secondary
            transition
            hover:text-primary-hover
            hover:underline
            underline-offset-4
            active:text-primary-active
            "
              >
                {link.label}
              </NavLink>
            ))}
          </ul>

          <div className="gap-2 hidden lg:flex">
            <Button size="responsive">Sign Up</Button>
            <Button size="responsive" variant="ghost">
              Login
            </Button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-primary-text"
          >
            <TbMenu size={25} />
          </button>
        </div>
      </nav>
      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-50 bg-bg/95 backdrop-blur-xl transition-all duration-500 ease-in-out lg:hidden flex flex-col px-6 py-24 ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* close button */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-6 right-6 text-text hover:text-primary transition-colors"
        >
          <IoClose size={30} />
        </button>

        {/* mobile nav links */}
        <ul className="flex flex-col w-full">
          {navLinks.map((link) => (
            <li key={link.label} className="border-b border-border">
              <NavLink
                to={link.to}
                className="
            flex
            items-center
            justify-between
            py-5
            font-body
            text-h3
            font-semibold
            text-text
            transition-colors
            hover:text-primary-hover
            active:text-primary-active
          "
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* actions */}
        <div className="w-full pt-6 mt-auto flex flex-col gap-3">
          <Button size="md" className="w-full">
            Sign Up
          </Button>

          <Button size="md" variant="ghost" className="w-full">
            Login
          </Button>
        </div>
      </div>
    </>
  );
}
