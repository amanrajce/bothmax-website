'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 w-full font-sans z-50 bg-white h-16 transition-all duration-200 ${
          isScrolled 
            ? "border-b border-slate-200 shadow-sm" 
            : "border-b border-slate-100"
        }`}
      >
        {/* ✅ FIXED: Use standard div with container classes instead of @/ui/container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-full flex justify-between items-center">
          
          <Link href="/" className="shrink-0 flex items-center">
            <img 
              src="/images/logo.png" 
              alt="Bothmax Medical Services" 
              className="h-8 w-auto object-contain" 
            />
          </Link>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <nav className="flex items-center gap-5 xl:gap-6">
              <NavLink href="/" label="Home" currentPath={pathname} />
              <NavLink href="/about" label="About Us" currentPath={pathname} />
              <NavLink href="/services" label="Our Services" currentPath={pathname} />
              <NavLink href="/clients" label="Clients" currentPath={pathname} />
            </nav>

            <Link href="/request-proposal">
              <Button className="bg-[#ef6200] hover:bg-orange-600 active:bg-orange-700 text-white font-bold h-9 px-5 text-sm rounded-sm shadow-sm transition-all hover:translate-y-0 active:scale-95">
                Request Proposal
              </Button>
            </Link>
          </div>

          <button 
            className="lg:hidden p-2 -mr-2 text-slate-700 hover:text-[#ef6200] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-16 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-lg lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
            {/* ✅ FIXED: Use standard div here as well */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <nav className="flex flex-col space-y-1">
                <MobileLink href="/" label="Home" currentPath={pathname} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileLink href="/about" label="About Us" currentPath={pathname} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileLink href="/services" label="Our Services" currentPath={pathname} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileLink href="/clients" label="Clients" currentPath={pathname} onClick={() => setIsMobileMenuOpen(false)} />
              </nav>
              
              <div className="pt-4 mt-4 border-t border-slate-100">
                <Link href="/request-proposal" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#371876] hover:bg-[#2a125a] text-white font-bold h-12 rounded-sm shadow-md">
                    Request Proposal
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function NavLink({ href, label, currentPath }: { href: string, label: string, currentPath: string }) {
  const isActive = currentPath === href;
  return (
    <Link 
      href={href} 
      className={`text-sm font-semibold transition-colors relative group py-2 ${
        isActive ? "text-[#371876]" : "text-slate-700 hover:text-[#371876]"
      }`}
    >
      {label}
      <span className={`absolute -bottom-0 left-0 h-0.5 bg-[#ef6200] transition-all duration-300 ${
        isActive ? "w-full" : "w-0 group-hover:w-full"
      }`}></span>
    </Link>
  );
}

function MobileLink({ href, label, currentPath, onClick }: { href: string, label: string, currentPath: string, onClick: () => void }) {
  const isActive = currentPath === href;
  return (
    <Link 
      href={href} 
      onClick={onClick} 
      className={`flex items-center justify-between py-3 px-3 -mx-3 rounded-md font-medium transition-colors ${
        isActive 
          ? "bg-slate-50 text-[#371876]" 
          : "text-slate-700 hover:bg-slate-50 hover:text-[#371876]" 
      }`}
    >
      <span>{label}</span>
      {isActive && <ChevronRight className="w-5 h-5 text-[#ef6200]" />}
    </Link>
  );
}