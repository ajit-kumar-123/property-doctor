import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  PlusCircle,
  LayoutDashboard,
  LogOut,
  UserCircle,
  LogIn,
} from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Properties",
      path: "/properties",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative py-2 transition font-medium ${
      isActive
        ? "text-blue-700"
        : "text-gray-700 hover:text-blue-700"
    }`;

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const loadUser = () => {
      const savedUser =
        localStorage.getItem("propertyDoctorUser");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          localStorage.removeItem("propertyDoctorUser");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("propertyDoctorUser");

    setUser(null);
    closeMenu();

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md">

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMenu}
            className="text-2xl md:text-3xl font-extrabold tracking-tight"
          >
            <span className="text-blue-700">
              Property
            </span>

            <span className="text-gray-900">
              Doctor
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden lg:flex items-center gap-6">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={navLinkClass}
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-blue-700 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* LOGIN */}

            {!user && (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold border transition ${
                    isActive
                      ? "border-blue-700 bg-blue-50 text-blue-700"
                      : "border-gray-300 text-gray-700 hover:border-blue-700 hover:text-blue-700"
                  }`
                }
              >
                <LogIn size={18} />
                Login
              </NavLink>
            )}

            {/* LIST YOUR PROPERTY */}

            {!user && (
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-blue-800 text-white"
                      : "bg-blue-700 text-white hover:bg-blue-800"
                  }`
                }
              >
                <PlusCircle size={18} />
                List Your Property
              </NavLink>
            )}

            {/* LOGGED IN */}

            {user && (
              <>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition ${
                      isActive
                        ? "bg-blue-800 text-white"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`
                  }
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </NavLink>

                <div className="flex items-center gap-2 text-gray-700 font-semibold">
                  <UserCircle
                    size={21}
                    className="text-blue-700"
                  />

                  <span className="max-w-[130px] truncate">
                    {user.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-semibold"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}

          </nav>

          {/* DESKTOP CALL / WHATSAPP */}

          <div className="hidden lg:flex items-center gap-3">

            <a
              href="tel:+919999999999"
              className="flex items-center gap-2 border border-blue-700 text-blue-700 px-4 py-2.5 rounded-lg hover:bg-blue-700 hover:text-white transition font-semibold"
            >
              <Phone size={18} />
              Call Now
            </a>

            <a
              href="https://wa.me/917800340223"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            {isOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}

      {isOpen && (
        <div className="lg:hidden border-t bg-white shadow-lg">

          <nav className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-2">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* MOBILE LOGIN */}

            {!user && (
              <NavLink
                to="/login"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-2 mt-2 px-4 py-3 rounded-lg font-semibold border transition ${
                    isActive
                      ? "border-blue-700 bg-blue-50 text-blue-700"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                <LogIn size={19} />
                Login
              </NavLink>
            )}

            {/* MOBILE LIST YOUR PROPERTY */}

            {!user && (
              <NavLink
                to="/register"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-blue-800 text-white"
                      : "bg-blue-700 text-white hover:bg-blue-800"
                  }`
                }
              >
                <PlusCircle size={19} />
                List Your Property
              </NavLink>
            )}

            {/* MOBILE LOGGED IN */}

            {user && (
              <>
                <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 rounded-lg">
                  <UserCircle
                    size={24}
                    className="text-blue-700"
                  />

                  <div>
                    <p className="font-bold text-gray-900">
                      {user.name}
                    </p>

                    <p className="text-xs text-gray-500 capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>

                <NavLink
                  to="/dashboard"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition ${
                      isActive
                        ? "bg-blue-800 text-white"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`
                  }
                >
                  <LayoutDashboard size={19} />
                  Dashboard
                </NavLink>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-semibold"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              </>
            )}

            {/* MOBILE CALL */}

            <a
              href="tel:+917800340223"
              className="mt-3 flex items-center justify-center gap-2 bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              <Phone size={18} />
              Call Now
            </a>

            {/* MOBILE WHATSAPP */}

            <a
              href="https://wa.me/917800340223"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>

          </nav>

        </div>
      )}

    </header>
  );
}

export default Navbar;