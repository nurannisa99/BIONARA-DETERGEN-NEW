import React, { useState } from "react";
import { NavLink } from "react-router-dom"; // ganti Link jadi NavLink
import { Menu, X } from "lucide-react";
import logo from "../assets/logo-bionara.png";

const Nav = () => {
  const [open, setOpen] = useState(false);

  // class style untuk menu
  const baseClass =
    "px-4 py-2 rounded-full shadow-md transition-colors duration-200";
  const inactiveClass = "bg-green-900 text-white hover:bg-green-700";
  const activeClass = "bg-green-600 text-white"; // warna khusus menu aktif

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <NavLink to="/">
          <img src={logo} alt="Bionara Logo" className="h-10 w-auto" />
        </NavLink>

        {/* Menu Desktop */}
        <div className="hidden md:flex space-x-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Beranda
          </NavLink>
          <NavLink
            to="/tentang-kami"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Tentang Kami
          </NavLink>
          <NavLink
            to="/produk"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Produk
          </NavLink>
          <NavLink
            to="/informasi"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Informasi
          </NavLink>
          <NavLink
            to="/pemesanan"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Pemesanan
          </NavLink>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
{open && (
  <div className="md:hidden bg-white px-6 py-4 space-y-4 text-center">
    <NavLink
      to="/"
      end
      className={({ isActive }) =>
        `block ${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
      onClick={() => setOpen(false)}
    >
      Beranda
    </NavLink>
    <NavLink
      to="/tentang-kami"
      className={({ isActive }) =>
        `block ${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
      onClick={() => setOpen(false)}
    >
      Tentang Kami
    </NavLink>
    <NavLink
      to="/produk"
      className={({ isActive }) =>
        `block ${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
      onClick={() => setOpen(false)}
    >
      Produk
    </NavLink>
    <NavLink
      to="/informasi"
      className={({ isActive }) =>
        `block ${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
      onClick={() => setOpen(false)}
    >
      Informasi
    </NavLink>
    <NavLink
      to="/pemesanan"
      className={({ isActive }) =>
        `block ${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
      onClick={() => setOpen(false)}
    >
      Pemesanan
    </NavLink>
  </div>
)}

    </nav>
  );
};

export default Nav;
