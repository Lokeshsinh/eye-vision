
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const routes = [
        { name: "Platform", id: "platform", type: "section" },
        { name: "Phases", path: "/phase", type: "page" },
        { name: "Compare", id: "compare", type: "section" },
        { name: "Industries", id: "industries", type: "main" },
        { name: "Responsible use", id: "responsible-use", type: "section" },
    ];

    // Scroll to section when URL hash changes
    useEffect(() => {
        if (!location.hash) return;

        const id = location.hash.replace("#", "");

        const frame = requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        return () => cancelAnimationFrame(frame);
    }, [location.pathname, location.hash]);


    // Section navigation
    const handleSectionClick = (id: string) => {
        setMenuOpen(false);

        if (location.pathname !== "/") {
            navigate(`/#${id}`);
        } else {
            navigate(`/#${id}`);

            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    useEffect(() => {
        if (location.pathname !== "/") {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    }, [location.pathname]);



    const handlePageClick = (path: string) => {
        setMenuOpen(false);
        navigate(path);
    };

    return (
        <motion.header
            className="fixed top-4 left-0 z-50 w-full px-4 sm:px-6 lg:px-12"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            <nav className="relative mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-[#3D4750]/10 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-xl sm:px-8">

                {/* Logo */}
                <motion.button
                    onClick={() => navigate("/")}
                    aria-label="Go to homepage"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.2,
                        duration: 0.4,
                    }}>
                    <img
                        src={logo}
                        alt="EYEVISION"
                        className="h-12 w-auto object-contain sm:h-[60px]"
                    />
                </motion.button>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {routes.map((route, index) => (
                        <motion.button
                            key={route.name}
                            onClick={() =>
                                route.type === "page"
                                    ? handlePageClick(route.path!)
                                    : handleSectionClick(route.id!)
                            }
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.2 + index * 0.1,
                                duration: 0.4,
                            }}
                            className={`group relative text-sm font-medium transition-colors duration-300 cursor-pointer ${route.type === "page" &&
                                location.pathname === route.path
                                ? "text-[#151B20]"
                                : "text-[#697782] hover:text-[#151B20]"
                                }`}
                        >
                            {route.name}

                            <span
                                className={`absolute -bottom-2 left-0 h-[2px] bg-[#3D4750] transition-all duration-300 ${route.type === "page" &&
                                    location.pathname === route.path
                                    ? "w-full"
                                    : "w-0 group-hover:w-full"
                                    }`}
                            />
                        </motion.button>
                    ))}
                </div>

                {/* Desktop contact button */}
                <button
                    onClick={() => handleSectionClick("contact")}
                    className="cursor-pointer group hidden items-center gap-3 rounded-full bg-[#3D4750] py-2 pl-2 pr-4 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#29333B] hover:shadow-lg lg:flex"
                >
                    <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white text-[#3D4750]">
                        <ArrowUpRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </span>

                    <span className="text-sm font-medium">
                        Contact Us
                    </span>
                </button>

                {/* Mobile menu button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3D4750] text-white transition-colors hover:bg-[#29333B] lg:hidden"
                >
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={menuOpen ? "close" : "menu"}
                            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                            transition={{ duration: 0.2 }}
                        >
                            {menuOpen ? <X size={22} /> : <Menu size={22} />}
                        </motion.span>
                    </AnimatePresence>
                </button>
            </nav>

            {/* Mobile dropdown */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -15, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -15, scale: 0.97 }}
                        transition={{ duration: 0.3 }}
                        className="mx-auto mt-3 max-w-[1200px] overflow-hidden rounded-3xl border border-[#3D4750]/10 bg-white p-5 shadow-xl backdrop-blur-xl lg:hidden"
                    >
                        <div className="flex flex-col">
                            {routes.map((route, index) => (
                                <motion.button
                                    key={route.name}
                                    onClick={() =>
                                        route.type === "page"
                                            ? handlePageClick(route.path!)
                                            : handleSectionClick(route.id!)
                                    }
                                    className="group flex items-center justify-between border-b border-[#3D4750]/10 py-4 text-left text-sm font-medium text-[#3D4750] transition-all hover:pl-2 hover:text-[#151B20]"
                                >
                                    {route.name}

                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </motion.button>
                            ))}
                        </div>

                        <button
                            onClick={() => handleSectionClick("contact")}
                            className="group mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#3D4750] px-5 py-3 text-white transition-all duration-300 hover:bg-[#29333B]"
                        >
                            Contact Us
                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}

export default Navbar;
