'use client'; 

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2,
  Users,
  Target,
  Award,
  Quote
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col font-sans text-slate-900 bg-white">
      
      {/* 🔹 HERO HEADER */}
      <section className="bg-slate-50 border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="text-[#ef6200] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Who We Are
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-[#371876] mb-6 leading-tight">
            Bridging the gap between <br/> 
            <span className="text-slate-900">Healthcare Delivery</span> & Financial Realization.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            Bothmax Medical Services is India’s premier partner for hospitals navigating the complexities of cashless billing. We convert administrative burdens into financial growth.
          </p>
        </div>
      </section>

      {/* 🔹 OUR STORY & MISSION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            
            {/* Image Side */}
            <div className="flex-1 w-full relative max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800" 
                  alt="Corporate Meeting" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none"></div>
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-xl border-l-4 border-[#ef6200] hidden sm:block rounded-sm">
                <p className="text-4xl font-serif text-[#371876] mb-1">15+</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Years of Excellence</p>
              </div>
            </div>

            {/* Content Side */}
            <div className="flex-1">
              <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-6">
                The Bothmax Mission.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6 font-light">
                Headquartered in <strong>Palwal, Haryana</strong> with a pan-India presence, Bothmax Medical Services was founded to solve a critical problem: <strong>Hospitals create value but struggle to capture it.</strong>
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light">
                Hospitals empanelled with schemes like <strong>ECHS, CGHS, and Ayushman Bharat</strong> often face delays, arbitrary deductions, and rejections. Our mission is to eliminate these bottlenecks. Unlike traditional outsourcing firms that work remotely, we embed our expertise directly into your infrastructure.
              </p>
              
              <div className="space-y-4">
                <BenefitRow text="Eliminating the burden of in-house claim management." />
                <BenefitRow text="Ensuring 100% compliance with changing govt guidelines." />
                <BenefitRow text="Recovering stuck payments from PSU corporates." />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🔹 CEO MESSAGE (Optimized Typography) */}
      <section className="bg-[#371876] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <Quote className="w-10 h-10 text-[#ef6200] mx-auto mb-8 opacity-80" />
          
          <h3 className="font-serif text-xl md:text-2xl leading-relaxed mb-10 italic opacity-90 font-light text-center">
            "We don't just advise; we execute. Our goal is to free hospitals from complex administrative tasks so they can focus on their core responsibility—patient care. We stop leakages through advanced QC checks and entrepreneurial accountability."
          </h3>
          
          <div className="flex flex-col items-center justify-center gap-1">
            <div className="h-px w-8 bg-[#ef6200] mb-3"></div>
            <p className="text-base font-bold text-white tracking-wide">Dr. Amit Kumar</p>
            <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">
              Chief Executive Officer
            </p>
          </div>
        </div>
      </section>

      {/* 🔹 CORE VALUES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-4">Our Core Values</h2>
            <div className="w-16 h-1 bg-[#ef6200] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border-b border-r border-slate-200 hover:bg-slate-50 transition-colors group">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 group-hover:border-[#ef6200] transition-colors">
                <Target className="w-6 h-6 text-[#371876]" />
              </div>
              <h3 className="font-serif text-xl text-[#371876] mb-3">Precision & Accountability</h3>
              <p className="text-slate-600 font-light leading-relaxed text-sm">
                Every claim is handled with an owner's mindset. We utilize AI-based QC checks to ensure error-free billing and minimize rejection rates.
              </p>
            </div>

            <div className="p-8 border-b border-r border-slate-200 hover:bg-slate-50 transition-colors group">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 group-hover:border-[#ef6200] transition-colors">
                <Users className="w-6 h-6 text-[#371876]" />
              </div>
              <h3 className="font-serif text-xl text-[#371876] mb-3">Onsite Manpower</h3>
              <p className="text-slate-600 font-light leading-relaxed text-sm">
                We are distinct in our approach. We deploy trained Billing Managers, Doctors, and Pharmacists directly to your facility to manage operations in real-time.
              </p>
            </div>

            <div className="p-8 border-b border-r border-slate-200 hover:bg-slate-50 transition-colors group">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 group-hover:border-[#ef6200] transition-colors">
                <Award className="w-6 h-6 text-[#371876]" />
              </div>
              <h3 className="font-serif text-xl text-[#371876] mb-3">Result Oriented</h3>
              <p className="text-slate-600 font-light leading-relaxed text-sm">
                Our success is tied to yours. We focus on optimized revenue realization and stopping leaks, converting your fixed overheads into variable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 STATS */}
      <section className="bg-slate-900 text-white py-20 border-t-4 border-[#ef6200]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem number="20+" label="Panels Managed" />
            <StatItem number="15+" label="Years Experience" />
            <StatItem number="100%" label="Process Transparency" />
            <StatItem number="India" label="National Presence" />
          </div>
        </div>
      </section>

      {/* 🔹 CTA */}
      <section className="bg-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-6">
            Ready to optimize your revenue cycle?
          </h2>
          <p className="text-slate-500 text-lg mb-10 font-light">
            Whether you are a newly empanelled hospital or looking to improve efficiency, 
            Bothmax is your trusted partner for stress-free billing.
          </p>
          <Link href="/request-proposal">
            <Button className="bg-[#ef6200] hover:bg-orange-700 text-white font-bold h-14 px-12 text-sm uppercase tracking-widest rounded-sm shadow-xl transition-transform hover:-translate-y-1">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}

// ---------------------------
// 🧩 HELPER COMPONENTS
// ---------------------------

function BenefitRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-4">
      <CheckCircle2 className="w-5 h-5 text-[#ef6200] shrink-0 mt-1" />
      <span className="text-slate-700 font-medium">{text}</span>
    </div>
  );
}

function StatItem({ number, label }: { number: string, label: string }) {
  return (
    <div className="p-4">
      <div className="text-4xl md:text-5xl font-serif text-white mb-2">{number}</div>
      <div className="text-xs font-bold text-[#ef6200] uppercase tracking-widest">{label}</div>
    </div>
  );
}