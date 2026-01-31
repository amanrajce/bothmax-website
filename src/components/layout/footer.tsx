'use client';

import Link from "next/link";
import { 
  Facebook, 
  Linkedin, 
  Twitter, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#371876] text-white border-t border-white/10 font-sans">
      
      {/* 🔹 MAIN FOOTER CONTENT - Reduced vertical padding from py-20 to py-12 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              {/* ✅ ACTUAL LOGO IMPLEMENTED */}
              <img 
                src="/images/logo1.png" 
                alt="Bothmax Medical Services" 
                className="h-9 w-auto object-contain brightness-0 invert" // Invert makes the logo white for dark background
              />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs font-light">
              India's premier healthcare financial partner. We streamline billing operations, ensuring hospitals get paid faster and fuller.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3 pt-1">
              <SocialIcon icon={Linkedin} href="https://www.linkedin.com/company/bothmax-medical-services/" />
              <SocialIcon icon={Twitter} href="#" />
              <SocialIcon icon={Facebook} href="#" />
              <SocialIcon icon={Instagram} href="#" />
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-5 text-white uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2.5">
              <FooterLink href="/" label="Home" />
              <FooterLink href="/about" label="About Us" />
              <FooterLink href="/services" label="Our Services" />
              <FooterLink href="/clients" label="Clients & Partners" />
              <FooterLink href="/request-proposal" label="Request Proposal" />
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-sm font-bold mb-5 text-white uppercase tracking-widest">Our Expertise</h4>
            <ul className="space-y-2.5">
              <FooterLink href="/services" label="Turnkey Billing Operations" />
              <FooterLink href="/services" label="ECHS & CGHS Empanelment" />
              <FooterLink href="/services" label="Old Claim Recovery" />
              <FooterLink href="/services" label="Revenue Cycle Audit" />
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="text-sm font-bold mb-5 text-white uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#ef6200] shrink-0 mt-1" />
                <span className="text-slate-300 text-xs leading-relaxed">
                  96, Near Govt. School, Dundsa,<br/>
                  Palwal, Haryana - 121102
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#ef6200] shrink-0" />
                <a href="tel:9910924830" className="text-slate-300 text-xs hover:text-white transition-colors">
                  +91 99109 24830
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#ef6200] shrink-0" />
                <a href="mailto:bothmaxmedicalservices@gmail.com" className="text-slate-300 text-xs hover:text-white transition-colors break-all">
                  bothmaxmedicalservices@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* 🔹 BOTTOM BAR: Slimmed down padding */}
      <div className="border-t border-white/5 bg-[#2f1463]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            
            <p className="text-[10px] text-slate-400 font-light uppercase tracking-tight">
              © {currentYear} Bothmax Medical Services. All rights reserved.
            </p>

            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase tracking-tight">
              <span>Developed & Maintained by</span>
              <a 
                href="https://www.linkedin.com/in/amanrajce/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#ef6200] hover:text-white font-bold transition-colors ml-1"
              >
                Aman Raj
              </a>
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
}

// ---------------------------
// 🧩 SUB-COMPONENTS
// ---------------------------

function FooterLink({ href, label }: { href: string, label: string }) {
  return (
    <li>
      <Link 
        href={href} 
        className="group flex items-center gap-2 text-xs text-slate-400 hover:text-[#ef6200] transition-colors"
      >
        <ArrowRight className="w-3 h-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
        {label}
      </Link>
    </li>
  );
}

function SocialIcon({ icon: Icon, href }: { icon: any, href: string }) {
  return (
    <a 
      href={href} 
      target="_blank"
      rel="noopener noreferrer"
      className="w-7 h-7 flex items-center justify-center rounded-sm bg-white/5 hover:bg-[#ef6200] text-slate-300 hover:text-white transition-all"
    >
      <Icon className="w-3.5 h-3.5" />
    </a>
  );
}