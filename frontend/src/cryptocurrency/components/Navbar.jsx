
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import LangTranslator from "./LangTranslator";

const NAV_LINKS = ["Home", "About", "Plans", "Portfolio", "Assurance", "Testimonial", "Our-Team", "Contact", "Guide"];

const NavLinks = ({ className, onClick }) =>
    NAV_LINKS.map((link) => (
        <a key={link} href={`#${link.toLowerCase()}`} onClick={onClick} className={className}>
            {link.replace("-", " ")}
        </a>
    ));

const AuthLinks = ({ className, onClick }) => (
    <div className={className}>
        <a href="/invest/login" onClick={onClick} className="py-2 font-body text-sm whitespace-nowrap hover:text-yellow-400">
            Signin
        </a>
        <a href="/invest/register" onClick={onClick} className="rounded-md bg-yellow-400 px-6 py-2.5 text-center font-body font-bold whitespace-nowrap text-black hover:bg-yellow-200">
            Get Started
        </a>
    </div>
);

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="fixed z-[9999] mt-8 w-full bg-black px-4 py-4 text-white sm:px-6">
            <div className="flex items-center justify-between gap-3 mr-10">
                <a href="#home" translate="no" className="notranslate flex min-w-0 items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-2xl font-black text-black">G</span>
                    {/* <span className="truncate font-heading text-lg font-semibold">Growth Capital</span> */}
                </a>

                <div className="hidden items-center gap-5 xl:flex">
                    <NavLinks className="font-body text-sm whitespace-nowrap hover:text-yellow-400" />
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    <LangTranslator />
                    <AuthLinks className="hidden items-center gap-4 xl:flex" />
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-800 hover:border-yellow-400 hover:text-yellow-400 xl:hidden"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </div>
            </div>

            <div className={`absolute left-0 top-full max-h-[75vh] w-full overflow-y-auto border-t border-gray-800 bg-black px-4 pb-4 shadow-xl transition-all duration-300 sm:px-6 xl:hidden ${isMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                <NavLinks onClick={closeMenu} className="block border-b border-gray-900 py-3 font-body text-sm hover:pl-2 hover:text-yellow-400" />
                <AuthLinks onClick={closeMenu} className="mt-4 flex flex-col gap-3" />
            </div>
        </nav>
    );
};

export default Navbar;