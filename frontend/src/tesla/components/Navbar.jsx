import { Car, Menu, X } from "lucide-react";
import { useState } from "react";
import LangTranslator from "./LangTranslator";

const NAV_LINKS = [
  { label: "Vehicles", href: "/vehicles" },
  { label: "Configurator", href: "/configurator" },
  { label: "Test Drive", href: "/test-drive" },
  { label: "Invest", href: "/investment" },
  { label: "Support", href: "/support" },
];

const NavLinks = () =>
  NAV_LINKS.map(({ label, href }) => (
    <a key={href} href={href} className="whitespace-nowrap hover:text-blue-800 transition-colors">
      {label}
    </a>
  ));

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed z-999 flex w-full h-18 items-center gap-3 px-3 bg-gray-100/70 shadow-sm text-gray-600">
      <a href="/" translate="no" className="notranslate mr-auto flex min-w-0 items-center gap-2">
        <Car size={28} className="shrink-0 text-blue-800" />
        <span className="truncate text-sm sm:text-[18px] font-bold uppercase text-black hover:text-blue-800">
          Tesla NEURALINK
        </span>
      </a>

      {/* large screens */}
      <div className="hidden lg:flex items-center gap-5">
        <NavLinks />
        <a href="/account" className="rounded-xl border border-gray-800 px-6 py-2.5 font-semibold text-gray-800 hover:bg-gray-800 hover:text-gray-100 transition-colors">
          Account
        </a>
      </div>

      <div className="shrink-0">
        <LangTranslator theme="light" />
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex shrink-0 lg:hidden text-black hover:text-blue-800 cursor-pointer"
      >
        {isOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      {/* small screens */}
      {isOpen && (
        <div className="absolute top-18 left-0 flex w-full flex-col gap-6 bg-white px-12 py-4 shadow-sm lg:hidden">
          <NavLinks />
          <a href="/account" className="rounded-xl bg-blue-800 px-6 py-3 font-semibold text-gray-100 hover:bg-blue-800/90">
            Account
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;