import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-500
        ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl shadow-[0_0_30px_rgba(250,204,21,0.15)]"
            : "bg-black/20 backdrop-blur-lg"
        }
      `}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <a
          href="#home"
          className="
            text-yellow-400
            text-xl
            md:text-3xl
            font-bold
            tracking-[6px]
            hover:scale-105
            transition-all
            duration-300
          "
        >
          SHASHI VISUALS
        </a>

        {/* Navigation */}
        <div className="hidden md:flex gap-10 text-white font-medium">

          <a
            href="#about"
            className="
              relative
              hover:text-yellow-400
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-yellow-400
              hover:after:w-full
              after:transition-all
            "
          >
            About
          </a>

          <a
            href="#services"
            className="
              relative
              hover:text-yellow-400
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-yellow-400
              hover:after:w-full
              after:transition-all
            "
          >
            Services
          </a>

          <a
            href="#featured"
            className="
              relative
              hover:text-yellow-400
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-yellow-400
              hover:after:w-full
              after:transition-all
            "
          >
            Featured
          </a>

          <a
            href="#portfolio"
            className="
              relative
              hover:text-yellow-400
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-yellow-400
              hover:after:w-full
              after:transition-all
            "
          >
            Portfolio
          </a>

          <a
            href="#contact"
            className="
              relative
              hover:text-yellow-400
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-yellow-400
              hover:after:w-full
              after:transition-all
            "
          >
            Contact
          </a>

        </div>
      </div>
    </nav>
  );
}