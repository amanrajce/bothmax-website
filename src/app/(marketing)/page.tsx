'use client'; 

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Phone,
  ShieldCheck,
  Stethoscope,
  BadgeIndianRupee,
  FileText,
  LineChart,
  Briefcase,
  Layers,
  Lock
} from "lucide-react";

// 🔹 DATA: PARTNERS
const PARTNERS = [
  { name: "Indian Railways", src: "/logos/railways.png" },
  { name: "Ayushman Bharat", src: "/logos/ayushman.png" },
  { name: "ESIC", src: "/logos/esic.png" },
  { name: "NTPC", src: "/logos/ntpc.png" },
  { name: "Air India", src: "/logos/airindia.png" },
  { name: "BSNL", src: "/logos/bsnl.png" },
  { name: "IIT", src: "/logos/iit.png" },
  { name: "IGNOU", src: "/logos/ignou.png" },
  { name: "CGHS", src: "/logos/cghs.png" }
];

export default function HomePage() {
  return (
    <div className="flex flex-col font-sans text-slate-900 bg-white">
      
      {/* 🔹 HERO SECTION */}
      <section className="relative bg-slate-50 border-b border-slate-200 z-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-16 lg:py-28">
            
            {/* Left: Text Content */}
            <div className="flex-1 w-full max-w-2xl relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-[#ef6200]"></div>
                <span className="text-[#371876] font-bold tracking-[0.2em] uppercase text-xs">
                  Premier Financial Partner
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-medium text-[#371876] mb-6 leading-[1.1] tracking-tight">
                End-to-End <br/>
                <span className="text-slate-900">Cashless Billing.</span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
                We specialize in comprehensive Credit Billing Management. From <strong>CGHS & ECHS</strong> to private insurance, we ensure zero leakage and 100% claim realization.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/request-proposal" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-[#371876] hover:bg-[#2a125a] text-white rounded-sm h-14 px-10 text-sm uppercase tracking-widest shadow-xl transition-all">
                    Schedule Consultation
                  </Button>
                </Link>
                
                <a 
                  href="tel:9910924830" 
                  className="flex items-center justify-center sm:justify-start gap-4 px-6 h-14 border-b-2 border-slate-200 hover:border-[#371876] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-slate-400 group-hover:text-[#371876]" />
                  <span className="font-bold text-slate-900 text-sm">9910924830</span>
                </a>
              </div>
            </div>
            
            {/* Right: Hero Image (Professional, No Cloud, No Zoom, No Quote) */}
            <div className="flex-1 w-full relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=800" 
                  alt="Medical Team" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Subtle inner ring to define edges cleanly without harsh borders */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10 pointer-events-none"></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🔹 LIVE TICKER */}
      <section className="bg-white border-b border-slate-200 py-10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Trusted by India's Major Corporates
          </p>
        </div>
        <div className="w-full overflow-hidden relative">
          <div className="animate-marquee flex items-center">
             {[...PARTNERS, ...PARTNERS].map((partner, i) => (
               <div key={i} className="flex-shrink-0 flex items-center justify-center w-40 md:w-56 px-6 hover:scale-105 transition-transform duration-300">
                 <img src={partner.src} alt={partner.name} className="h-12 w-auto object-contain" />
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 🔹 THE ADVANTAGE */}
      <section className="bg-[#371876] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left: Heading */}
            <div className="lg:col-span-4">
              <div className="w-12 h-1 bg-[#ef6200] mb-8"></div>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
                The Bothmax <br/> <span className="text-white/60">Difference.</span>
              </h2>
              <p className="text-white/80 font-light leading-relaxed text-lg">
                We bring a differentiated approach to revenue cycle management, combining institutional expertise with onsite execution.
              </p>
            </div>

            {/* Right: Grid of Benefits */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
              <AdvantageItem 
                icon={ShieldCheck}
                title="Risk-Free Model"
                desc="We navigate complex guidelines so you don't have to. Zero liability for the hospital."
              />
              <AdvantageItem 
                icon={Stethoscope}
                title="Medical Staffing"
                desc="We deploy qualified Doctors & Pharmacists directly on our payroll to your facility."
              />
              <AdvantageItem 
                icon={BadgeIndianRupee}
                title="Cost Effective"
                desc="Significantly reduce your overhead. We convert fixed costs into variable success-based outcomes."
              />
              <AdvantageItem 
                icon={FileText}
                title="Audit Ready"
                desc="Daily Quality Control (QC) checks ensure 100% compliance with ISO standards."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 SERVICES */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-200 pb-8">
             <div className="max-w-2xl">
                <span className="text-[#ef6200] font-bold text-xs tracking-[0.2em] uppercase mb-2 block">Capabilities</span>
                <h2 className="font-serif text-4xl text-[#371876]">Our Services.</h2>
             </div>
             <Link href="/services" className="hidden md:inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#371876] transition-colors">
                View All Capabilities <ArrowRight className="w-4 h-4"/>
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-l border-slate-200">
            <ServiceCard 
              type="Type 1: Turnkey"
              title="Department Operations"
              desc="We deploy our own manpower—Billing Managers, Doctors, and Pharmacists—to run your daily operations."
              icon={Briefcase}
              href="/services"
            />
            <ServiceCard 
              type="Type 2: Growth"
              title="Revenue Optimization"
              desc="Stop revenue leakages. Maximize claim realization and Hospital Revenue per Occupied Bed (ARPOB)."
              icon={LineChart}
              href="/services"
            />
            <ServiceCard 
              type="Type 3: Protection"
              title="Legacy Recovery"
              desc="Recover pending bills from PSU Corporate accounts. We settle difficult accounts stuck for years."
              icon={Lock}
              href="/services"
            />
            <ServiceCard 
              type="Strategy"
              title="Strategic Consulting"
              desc="Expert guidance on financial workflows, legal compliance, and operational efficiency."
              icon={Layers}
              href="/contact"
            />
          </div>

          <div className="mt-12 text-center md:hidden">
             <Link href="/services" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ef6200]">
                View All Capabilities <ArrowRight className="w-4 h-4"/>
             </Link>
          </div>
        </div>
      </section>

      {/* 🔹 CTA FOOTER */}
      <section className="bg-slate-50 border-t border-slate-200 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#371876] mb-6">
            Partner with Bothmax.
          </h2>
          <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto font-light">
            Eliminate the burden of in-house claim management. 
            Connect with us for a professional audit.
          </p>
          <Link href="/request-proposal">
            <Button className="bg-[#ef6200] hover:bg-orange-700 text-white font-bold h-14 px-12 text-sm uppercase tracking-widest rounded-sm shadow-xl transition-transform hover:-translate-y-1">
              Request Proposal
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}

// ------------------------------------------------
// 🧩 SUB-COMPONENTS
// ------------------------------------------------

function AdvantageItem({ title, desc, icon: Icon }: { title: string, desc: string, icon: any }) {
  return (
    <div className="bg-[#371876] p-8 sm:p-10 border border-white/10 hover:bg-[#412085] transition-colors group">
      <div className="mb-6">
        <Icon className="w-8 h-8 text-[#ef6200] stroke-[1.5]" />
      </div>
      <h3 className="font-serif text-xl text-white mb-3">{title}</h3>
      <p className="text-white/60 font-light text-sm leading-relaxed group-hover:text-white/80 transition-colors">
        {desc}
      </p>
    </div>
  );
}

function ServiceCard({ type, title, desc, icon: Icon, href }: { type: string, title: string, desc: string, icon: any, href: string }) {
  return (
    <div className="border-b border-r border-slate-200 p-10 sm:p-14 hover:bg-slate-50 transition-all duration-300 group relative">
      <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
        <ArrowRight className="w-6 h-6 text-[#ef6200]" />
      </div>
      
      <div className="mb-6 inline-block p-3 bg-slate-50 rounded-full group-hover:bg-white border border-slate-100 group-hover:border-[#ef6200] transition-colors">
        <Icon className="w-6 h-6 text-[#371876]" strokeWidth={1.5} />
      </div>

      <span className="block text-[#ef6200] font-bold text-[10px] tracking-[0.2em] uppercase mb-3">
        {type}
      </span>
      
      <h3 className="font-serif text-2xl text-[#371876] mb-4 group-hover:translate-x-1 transition-transform duration-300">
        {title}
      </h3>
      
      <p className="text-slate-600 font-light leading-relaxed text-sm mb-8 max-w-sm">
        {desc}
      </p>

      <Link href={href} className="inline-block border-b border-[#371876] pb-1 text-xs font-bold uppercase tracking-widest text-[#371876] hover:text-[#ef6200] hover:border-[#ef6200] transition-colors">
        Read More
      </Link>
    </div>
  );
}