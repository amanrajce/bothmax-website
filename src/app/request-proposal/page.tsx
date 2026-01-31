'use client'; 

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  UploadCloud, 
  FileText, 
  Phone, 
  Mail, 
  MapPin,
  ShieldCheck,
  ChevronDown,
  X
} from "lucide-react";
import { useState, useRef } from "react";

export default function RequestProposalPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Drag & Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  // Handle Manual Selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  // Validation Logic (Max 5MB)
  const validateAndSetFile = (selectedFile: File) => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (selectedFile.size > maxSize) {
      alert("File size exceeds 5MB limit.");
      return;
    }
    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // 🔹 FORCE WHITE THEME STYLES (The Fix)
  // We use '!bg-white' and '!text-slate-900' to override any system dark mode defaults
  const inputStyles = "h-12 !bg-white !text-slate-900 border-slate-300 focus:border-[#ef6200] focus:ring-2 focus:ring-[#ef6200] placeholder:text-slate-400";

  return (
    <div className="flex flex-col font-sans text-slate-900 bg-white">
      
      {/* 🔹 HERO HEADER */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="text-[#ef6200] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Start Your Transformation
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-[#371876] mb-6 leading-tight">
            Request a Customized <br/> 
            <span className="text-slate-900">Billing Proposal.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Fill out the form below. Our expert team will analyze your requirements and provide a tailored solution within 24 hours.
          </p>
        </div>
      </section>

      {/* 🔹 FORM & INFO SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* LEFT: THE FORM */}
            <div className="lg:col-span-8">
              <div className="bg-white p-8 sm:p-10 border border-slate-200 rounded-sm shadow-xl shadow-slate-200/50">
                <h2 className="font-serif text-2xl text-[#371876] mb-8">Hospital Details</h2>
                
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  
                  {/* Row 1 */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label text="Hospital Name" required />
                      <Input required placeholder="Enter Hospital Name" className={inputStyles} />
                    </div>
                    <div className="space-y-2">
                      <Label text="City / State" required />
                      <Input required placeholder="e.g. Gurugram, Haryana" className={inputStyles} />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label text="Contact Person" required />
                      <Input required placeholder="Full Name" className={inputStyles} />
                    </div>
                    <div className="space-y-2">
                      <Label text="Designation" required />
                      <Input required placeholder="e.g. Medical Director / Owner" className={inputStyles} />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label text="Phone Number" required />
                      <Input required type="tel" placeholder="+91" className={inputStyles} />
                    </div>
                    <div className="space-y-2">
                      <Label text="Email Address" required />
                      <Input required type="email" placeholder="name@hospital.com" className={inputStyles} />
                    </div>
                  </div>

                  {/* Service Selection - Professional Dropdown */}
                  <div className="space-y-2">
                    <Label text="Service Interested In" required />
                    <div className="relative">
                      {/* Fixed: Added defaultValue and !bg-white to force white background */}
                      <select 
                        required 
                        defaultValue="" 
                        className="appearance-none flex h-12 w-full items-center justify-between rounded-md border border-slate-300 !bg-white px-3 py-2 text-sm !text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ef6200] focus:border-[#ef6200] cursor-pointer"
                      >
                        <option value="" disabled>Select a Service...</option>
                        <option value="turnkey">Turnkey Billing Operations</option>
                        <option value="new_empanelment">New Empanelment (CGHS/ECHS/TPA)</option>
                        <option value="recovery">Old Claim / Bill Recovery</option>
                        <option value="audit">General Audit & Consultation</option>
                      </select>
                      {/* Custom Arrow Icon */}
                      <ChevronDown className="absolute right-3 top-3.5 h-5 w-5 text-slate-500 pointer-events-none" />
                    </div>
                  </div>

                  {/* File Upload Area */}
                  <div className="space-y-2">
                    <Label text="Attach Documents (Optional)" />
                    
                    {!file ? (
                      <div 
                        className={`!bg-white border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${isDragging ? 'border-[#ef6200] bg-[#ef6200]/5' : 'border-slate-300 hover:border-[#371876] hover:bg-slate-50'}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-4" />
                        <p className="text-sm text-slate-700 font-medium">
                          <span className="text-[#ef6200]">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          PDF, DOCX, or Excel (Max 5MB)
                        </p>
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          className="hidden" 
                          accept=".pdf,.doc,.docx,.xls,.xlsx"
                          onChange={handleFileSelect}
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white border border-slate-200 rounded-md">
                            <FileText className="w-5 h-5 text-[#371876]" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-700 truncate max-w-[200px]">{file.name}</p>
                            <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <button 
                          onClick={removeFile}
                          className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                        >
                          <X className="w-4 h-4 text-slate-500" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Additional Message */}
                  <div className="space-y-2">
                    <Label text="Additional Requirements" />
                    <Textarea 
                      placeholder="Tell us about your current challenges..." 
                      className="min-h-[120px] !bg-white !text-slate-900 border-slate-300 focus:border-[#ef6200] focus:ring-2 focus:ring-[#ef6200] placeholder:text-slate-400" 
                    />
                  </div>

                  <Button className="w-full h-14 bg-[#ef6200] hover:bg-orange-700 text-white font-bold text-sm uppercase tracking-widest rounded-sm shadow-lg">
                    Submit Proposal Request
                  </Button>

                </form>
              </div>
            </div>

            {/* RIGHT: CONTACT & TRUST INFO */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Direct Contact Card */}
              <div className="bg-[#371876] text-white p-8 rounded-sm shadow-xl">
                <h3 className="font-serif text-2xl mb-6">Direct Contact</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#ef6200] mt-1" />
                    <div>
                      <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Talk to CEO</p>
                      <p className="text-lg font-medium">9910924830</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#ef6200] mt-1" />
                    <div>
                      <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-lg font-medium break-all">bothmaxmedicalservices@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#ef6200] mt-1" />
                    <div>
                      <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Headquarters</p>
                      <p className="text-sm font-light leading-relaxed">
                        96, Near Govt. School,<br/>
                        Dundsa, Palwal,<br/>
                        Haryana - 121102
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens Next? */}
              <div className="bg-slate-50 p-8 border border-slate-200 rounded-sm">
                <h3 className="font-serif text-xl text-[#371876] mb-6">What Happens Next?</h3>
                <div className="space-y-6">
                  <StepItem 
                    number="1" 
                    text="We review your hospital details and requirements."
                  />
                  <StepItem 
                    number="2" 
                    text="Our experts prepare a customized strategy & commercial proposal."
                  />
                  <StepItem 
                    number="3" 
                    text="We schedule a call to discuss deployment timelines."
                  />
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-6 border border-[#ef6200]/20 bg-[#ef6200]/5 rounded-sm flex items-center gap-4">
                <ShieldCheck className="w-8 h-8 text-[#ef6200]" />
                <div>
                  <p className="font-bold text-[#371876]">Data Privacy</p>
                  <p className="text-xs text-slate-600">Your data is encrypted and 100% confidential.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

// ---------------------------
// 🧩 SUB-COMPONENTS
// ---------------------------

// 1. Reusable Label Component with Asterisk
function Label({ text, required = false }: { text: string, required?: boolean }) {
  return (
    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
      {text} {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

function StepItem({ number, text }: { number: string, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#371876] text-white flex items-center justify-center text-xs font-bold">
        {number}
      </div>
      <p className="text-sm text-slate-600 leading-relaxed font-medium">
        {text}
      </p>
    </div>
  );
}