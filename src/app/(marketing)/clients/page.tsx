'use client'; 

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck,
  Landmark,
  Briefcase,
  MapPin,
  Phone,
  FileSearch,
  Settings,
  Smile
} from "lucide-react";

// 🔹 DATA
const GOVT_PANELS = [
  "CGHS (Central Govt)",
  "ECHS (Ex-Servicemen)",
  "ESIC (Employee State)",
  "Ayushman Bharat (PMJAY)",
  "CAPF (Police Forces)",
  "Indian Railways",
  "DGEHS (Delhi Govt)",
  "State Health Schemes"
];

const PSU_CORPORATES = [
  "NTPC Limited",
  "Air India",
  "BSNL",
  "ONGC / Oil India",
  "Indian Oil (IOCL)",
  "FCI (Food Corp)",
  "IIT (Indian Inst. Tech)",
  "IGNOU"
];

export default function ClientsPage() {
  return (
    <div className="flex flex-col font-sans text-slate-900 bg-white">
      
      {/* 🔹 HERO SECTION */}
      <section className="bg-white pt-20 pb-16 lg:pt-24 lg:pb-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-[#371876] mb-6 sm:mb-8 leading-tight">
            Trusted by the Nation's <br/>
            <span className="relative inline-block">
              <span className="relative z-10">Healthcare Leaders.</span>
              <span className="absolute bottom-1 sm:bottom-2 left-0 w-full h-2 sm:h-3 bg-[#ef6200]/20 -z-0"></span>
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed mb-10 sm:mb-12">
            We bridge the gap between healthcare providers and paying authorities. 
            Over 15 years of experience managing the most complex billing ecosystems in India.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-slate-200 border-y border-slate-200 bg-slate-50/50">
            <StatBox value="15+" label="Years Experience" />
            <StatBox value="20+" label="Major Panels" />
            <StatBox value="100%" label="Compliance" />
            <StatBox value="PAN" label="India Presence" />
          </div>
        </div>
      </section>

      {/* 🔹 THE CLIENT ECOSYSTEM */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-4">Empanelment Portfolio.</h2>
            <p className="text-slate-500 font-light text-sm sm:text-base">
              Deep operational expertise across Government and Corporate payers.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Column 1: Government */}
            <div>
              <div className="flex items-center gap-4 mb-6 lg:mb-8 pb-4 border-b border-slate-200">
                <div className="p-3 bg-white border border-slate-200 shadow-sm rounded-sm">
                  <Landmark className="w-6 h-6 text-[#ef6200]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#371876]">Government Schemes</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {GOVT_PANELS.map((item, i) => (
                  <ClientCard key={i} name={item} icon={ShieldCheck} />
                ))}
              </div>
            </div>

            {/* Column 2: Corporate */}
            <div>
              <div className="flex items-center gap-4 mb-6 lg:mb-8 pb-4 border-b border-slate-200 mt-8 lg:mt-0">
                <div className="p-3 bg-white border border-slate-200 shadow-sm rounded-sm">
                  <Building2 className="w-6 h-6 text-[#371876]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#371876]">PSU & Corporates</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {PSU_CORPORATES.map((item, i) => (
                  <ClientCard key={i} name={item} icon={Briefcase} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🔹 IMPACT RESULTS */}
      <section className="py-16 lg:py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <ResultCard 
              title="Faster Claims" 
              desc="We reduce turnaround time (TAT) by ensuring error-free initial submissions."
              metric="3X Speed"
              icon={TrendingUp}
            />
            <ResultCard 
              title="Revenue Recovery" 
              desc="We recover old, stuck payments that hospitals had previously written off as losses."
              metric="Zero Leakage"
              icon={CheckCircle2}
            />
            <ResultCard 
              title="Admin Efficiency" 
              desc="Your medical staff focuses on patient care while we handle the complex paperwork."
              metric="100% Focus"
              icon={Briefcase}
            />
          </div>

        </div>
      </section>

      {/* 🔹 GEOGRAPHIC FOOTPRINT */}
      <section className="bg-[#371876] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          
          <MapPin className="w-10 h-10 lg:w-12 lg:h-12 text-[#ef6200] mx-auto mb-6 lg:mb-8 opacity-90" />
          
          <h2 className="font-serif text-3xl md:text-5xl mb-4 lg:mb-6">Pan-India Operations.</h2>
          <p className="text-white/70 font-light text-base lg:text-lg max-w-2xl mx-auto mb-10 lg:mb-12">
            Headquartered in Haryana, serving hospitals across the nation. 
            We deploy onsite teams to ensure local compliance and immediate resolution.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {["Haryana (HQ)", "Delhi NCR", "Rajasthan", "Uttar Pradesh", "Punjab", "Madhya Pradesh"].map((loc) => (
              <span key={loc} className="px-4 py-2 sm:px-6 sm:py-3 bg-white/5 border border-white/10 rounded-sm text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:text-[#371876] transition-colors cursor-default">
                {loc}
              </span>
            ))}
          </div>

        </div>
      </section>

      {/* 🔹 HOW TO GET STARTED (New Section) */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-4">How to Get Started?</h2>
            <p className="text-slate-500 font-light text-lg">
              Switching to Bothmax Medicals is simple and stress-free.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop Only) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>

            <StepCard 
              number="01"
              title="Schedule"
              desc="Contact us to schedule a free consultation with our experts."
              icon={Phone}
            />
            <StepCard 
              number="02"
              title="Assess"
              desc="We assess your hospital’s current billing process and gaps."
              icon={FileSearch}
            />
            <StepCard 
              number="03"
              title="Implement"
              desc="We deploy our onsite team and customized billing solutions."
              icon={Settings}
            />
            <StepCard 
              number="04"
              title="Enjoy"
              desc="Experience stress-free ECHS billing and faster payments."
              icon={Smile}
            />

          </div>
        </div>
      </section>

      {/* 🔹 CTA FOOTER */}
      <section className="bg-slate-50 py-16 lg:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-4xl text-[#371876] mb-4 lg:mb-6">
            Partner with the experts.
          </h2>
          <p className="text-slate-500 text-base lg:text-lg mb-8 lg:mb-10 font-light">
            If you’re looking for a trusted, experienced, and professional billing partner, 
            Bothmax Medicals is here to help.
          </p>
          <Link href="/request-proposal">
            <Button className="bg-[#ef6200] hover:bg-orange-700 text-white font-bold h-12 lg:h-14 px-8 lg:px-12 text-sm uppercase tracking-widest rounded-sm shadow-xl transition-transform hover:-translate-y-1">
              Start Partnership
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}

// ---------------------------
// 🧩 SUB-COMPONENTS
// ---------------------------

function StatBox({ value, label }: { value: string, label: string }) {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#371876] mb-1">{value}</div>
      <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</div>
    </div>
  );
}

function ClientCard({ name, icon: Icon }: { name: string, icon: any }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-slate-200 rounded-sm hover:border-[#ef6200] hover:shadow-md transition-all duration-300 group cursor-default">
      <div className="p-1.5 sm:p-2 bg-slate-50 rounded-full group-hover:bg-[#ef6200]/10 transition-colors shrink-0">
        <Icon className="w-4 h-4 text-slate-400 group-hover:text-[#ef6200] transition-colors" />
      </div>
      <span className="text-sm font-semibold text-slate-700 group-hover:text-[#371876] transition-colors leading-tight">
        {name}
      </span>
    </div>
  );
}

function ResultCard({ title, desc, metric, icon: Icon }: { title: string, desc: string, metric: string, icon: any }) {
  return (
    <div className="p-6 sm:p-8 bg-slate-50 border border-slate-100 rounded-sm hover:border-[#371876] transition-all group">
      <div className="flex justify-between items-start mb-4 sm:mb-6">
        <div className="p-2 sm:p-3 bg-white border border-slate-100 shadow-sm rounded-sm group-hover:border-[#371876] transition-colors">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#371876]" strokeWidth={1.5} />
        </div>
        <span className="text-[10px] sm:text-xs font-bold text-[#ef6200] bg-[#ef6200]/10 px-2 sm:px-3 py-1 rounded-full">
          {metric}
        </span>
      </div>
      <h3 className="font-serif text-lg sm:text-xl text-[#371876] mb-2 sm:mb-3">{title}</h3>
      <p className="text-slate-600 font-light text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function StepCard({ number, title, desc, icon: Icon }: { number: string, title: string, desc: string, icon: any }) {
  return (
    <div className="bg-white p-6 rounded-sm border border-slate-100 hover:border-[#ef6200] transition-colors text-center relative z-10 group">
      <div className="w-12 h-12 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#ef6200] transition-colors">
        <Icon className="w-6 h-6 text-[#371876] group-hover:text-white transition-colors" />
      </div>
      <div className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2">Step {number}</div>
      <h3 className="font-serif text-xl text-[#371876] mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-light">{desc}</p>
    </div>
  );
}