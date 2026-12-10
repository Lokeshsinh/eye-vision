
import { ArrowUpRight } from "lucide-react";
import { motion } from 'motion/react'
import logo from '../../assets/logo.png'
import { useNavigate } from "react-router-dom";

function Navbar() {
    // const [scrolled, setScrolled] = useState(false);

    // useEffect(() => {
    //     const handleScroll = () => {
    //         setScrolled(window.scrollY > 50);
    //     };

    //     window.addEventListener("scroll", handleScroll);

    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, []);

    const routes = [
        { name: "Platform", path: "" },
        { name: "Phases", path: "/phase" },
        { name: "Compare", path: "" },
        { name: "Industries", path: "" },
        { name: "Responsible use", path: "" },
    ];
    const navigate = useNavigate()
    return (
        <>


            <motion.header className="fixed top-4 left-0 w-full z-50 px-6 lg:px-12"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}>
                <nav className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between rounded-full bg-white shadow-md">

                    {/* Logo */}
                    <div>
                        <img
                            src={logo}
                            alt="EYEVISION"
                            className="h-[60px] w-auto object-contain"
                        />
                    </div>

                    {/* Routes */}
                    <div className="hidden lg:flex items-center gap-8">
                        {routes.map((route, index) => (
                            <span
                                onClick={() => navigate(route.path)}
                                key={index}
                                className="relative text-[#3D4750] text-sm font-medium cursor-pointer 
                                hover:text-[#3D4750] transition-colors duration-300
                                after:content-[''] after:absolute after:left-0 after:-bottom-1
                                after:w-0 after:h-[2px] after:bg-[#3D4750]
                                after:transition-all after:duration-300 after:ease-in-out
                                hover:after:w-full ml-2 hover:font-semiblod"
                            >
                                {route.name}
                            </span>
                        ))}
                    </div>

                    {/* Contact Button */}
                    <button className="group flex items-center gap-3 bg-[#3D4750] text-white rounded-full pl-2 pr-4 py-2.5 hover:bg-[#29333B] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                    cursor-pointer">
                        <span className="w-8 h-8 rounded-full bg-white text-[#3D4750] flex items-center justify-center overflow-hidden cursor-pointer">
                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 cursor-pointer"
                            />
                        </span>
                        <span className="text-sm font-medium">
                            Contact Us
                        </span>

                    </button>

                </nav>
            </motion.header>

        </>
    );
}

export default Navbar;