'use client'; 

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  TrendingUp, 
  History, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Activity,
  FileInput,
  CornerUpRight,
  BadgeCheck
} from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="flex flex-col font-sans text-slate-900 bg-white">
      
      {/* 🔹 HERO HEADER (Standardized Design) */}
      <section className="bg-slate-50 border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="text-[#ef6200] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Our Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-[#371876] mb-6 leading-tight">
            End-to-End <br/> 
            <span className="text-slate-900">Cashless Billing Solutions.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            From admission to final payment, we manage the entire lifecycle. We ensure error-free billing, efficient query resolution, and timely payments for your hospital.
          </p>
        </div>
      </section>

      {/* 🔹 CORE SERVICES (Your 3 Specific Domains) */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-4">Core Services.</h2>
            <div className="w-16 h-1 bg-[#ef6200] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-l border-t border-slate-200">
            
            {/* Service 1 */}
            <ServiceBlock 
              icon={FileText}
              title="Billing Process Services"
              desc="We manage your entire credit billing department. From patient admission intimation to final claim submission, we deploy our own expert manpower onsite to run daily operations."
            />

            {/* Service 2 */}
            <ServiceBlock 
              icon={Building2}
              title="New Empanelment Services"
              desc="We handle the complete empanelment (tie-up) process for Govt & Pvt panels (CGHS, ECHS, ESIC, TPAs). We manage the application, inspection, and onboarding for newly established hospitals."
            />

            {/* Service 3 */}
            <ServiceBlock 
              icon={History}
              title="Old Claim / Bill Recovery"
              desc="Specialized recovery of old pending bills. We audit years of stuck payments from PSU corporates, resolve historical queries, and protect the hospital from revenue loss."
            />

          </div>
        </div>
      </section>

      {/* 🔹 THE PROCESS (5 Steps - Adapted from Reference) */}
      <section className="bg-slate-50 py-20 lg:py-28 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="mb-16">
            <span className="text-[#ef6200] font-bold text-xs tracking-[0.2em] uppercase mb-2 block">The Workflow</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#371876]">How We Manage Billing.</h2>
            <p className="text-slate-600 font-light mt-4 max-w-2xl">
              We manage the entire billing process, ensuring a hassle-free experience for hospitals.
            </p>
          </div>

          <div className="grid gap-8">
            
            <ProcessRow 
              number="01"
              icon={FileInput}
              title="Admission & OPD Intimation"
              desc="We promptly inform ECHS/CGHS authorities about both elective and emergency cases to ensure seamless treatment approvals from the start."
            />

            <ProcessRow 
              number="02"
              icon={BadgeCheck}
              title="Approval Management"
              desc="We secure approvals for unlisted procedures and tests. We also handle the paperwork for extending hospital stays when clinically needed."
            />

            <ProcessRow 
              number="03"
              icon={FileText}
              title="Billing & Submission"
              desc="Accurate bill preparation in strict compliance with ECHS/CGHS guidelines. We ensure timely bill submission to ensure faster processing."
            />

            <ProcessRow 
              number="04"
              icon={CornerUpRight}
              title="Query Resolution & Follow-Ups"
              desc="Proactive handling of queries to avoid payment rejections. We provide timely responses to department requests to ensure a smooth workflow."
            />

            <ProcessRow 
              number="05"
              icon={TrendingUp}
              title="Payment Recovery & Reconciliation"
              desc="Regular follow-ups to expedite payments and prevent delays. We ensure minimum deductions and optimize your hospital's revenue."
            />

          </div>
        </div>
      </section>

      {/* 🔹 WHO CAN BENEFIT (Target Audience) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-6 leading-tight">
                Who Can Benefit from <br/> Our Services?
              </h2>
              <p className="text-slate-600 font-light leading-relaxed text-lg mb-8">
                Whether you’re struggling with payment delays, claim rejections, or administrative overload, Bothmax Medical Services provides a better way to manage your billing.
              </p>
              <Link href="/request-proposal">
                <Button className="bg-[#371876] hover:bg-[#2a125a] text-white rounded-sm px-8 h-12 shadow-lg">
                  Get a Free Audit
                </Button>
              </Link>
            </div>

            {/* Right Grid */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              
              <BenefitCard 
                title="Newly Empanelled Hospitals"
                desc="Hospitals that need expert billing management to set up their department correctly from Day 1."
              />
              
              <BenefitCard 
                title="Facing Inefficiencies"
                desc="Hospitals currently working with another billing company but facing delays, rejections, or poor communication."
              />
              
              <BenefitCard 
                title="In-House Teams"
                desc="Hospitals managing billing in-house that wish to improve efficiency, reduce workload, and stop revenue leakage."
              />

              <BenefitCard 
                title="Stuck Payments"
                desc="Hospitals with a backlog of old pending bills from PSU corporates that need immediate recovery solutions."
              />

            </div>
          </div>

        </div>
      </section>

      {/* 🔹 WHY CHOOSE US (Dark Mode) */}
      <section className="bg-[#371876] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl mb-6">Why Choose Bothmax?</h2>
            <div className="w-16 h-1 bg-[#ef6200] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <ReasonItem title="Faster Approvals" desc="We ensure quick processing to avoid delays in reimbursements." />
            <ReasonItem title="Error-Free Billing" desc="We reduce claim rejections and deductions through rigorous checks." />
            <ReasonItem title="Reduced Burden" desc="Your staff can focus on patient care while we handle the complexity." />
            <ReasonItem title="Proven Expertise" desc="Over 15 years of experience helping hospitals streamline ECHS billing." />
          </div>
        </div>
      </section>

      {/* 🔹 CTA FOOTER */}
      <section className="bg-slate-50 border-t border-slate-200 py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl text-[#371876] mb-6">
            Partner with the experts.
          </h2>
          <p className="text-slate-500 text-lg mb-10 font-light">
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

// ---------------------------
// 🧩 HELPER COMPONENTS
// ---------------------------

function ServiceBlock({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="group border-b border-r border-slate-200 p-10 hover:bg-slate-50 transition-all duration-300">
      <div className="mb-6 inline-block p-3 bg-slate-50 rounded-full group-hover:bg-white border border-slate-100 group-hover:border-[#ef6200] transition-colors">
        <Icon className="w-6 h-6 text-[#371876]" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-2xl text-[#371876] mb-4">{title}</h3>
      <p className="text-slate-600 font-light leading-relaxed text-sm mb-6">
        {desc}
      </p>
      <div className="flex items-center gap-2 text-[#371876] text-xs font-bold uppercase tracking-widest group-hover:text-[#ef6200] transition-colors cursor-pointer">
        View Details <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}

function ProcessRow({ number, icon: Icon, title, desc }: { number: string, icon: any, title: string, desc: string }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-8 border border-slate-200 bg-white rounded-sm hover:border-[#371876] transition-colors group">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-[#371876] font-serif font-bold text-xl border border-slate-100 group-hover:bg-[#371876] group-hover:text-white transition-colors">
          {number}
        </div>
      </div>
      <div>
        <h4 className="text-xl font-serif text-[#371876] mb-2 flex items-center gap-3">
          {title}
        </h4>
        <p className="text-slate-600 font-light leading-relaxed text-sm">{desc}</p>
      </div>
    </div>
  );
}

function BenefitCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-slate-50 p-8 border border-slate-200 hover:border-[#ef6200] transition-colors">
      <CheckCircle2 className="w-6 h-6 text-[#ef6200] mb-4" />
      <h3 className="font-serif text-xl text-[#371876] mb-3">{title}</h3>
      <p className="text-slate-600 font-light leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

function ReasonItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-4">
      <div className="w-12 h-1 bg-[#ef6200] mx-auto mb-6 opacity-50"></div>
      <h4 className="text-xl font-serif text-white mb-3">{title}</h4>
      <p className="text-white/70 font-light text-sm leading-relaxed">{desc}</p>
    </div>
  );
}