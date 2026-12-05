import { motion } from "motion/react";
import { PageHero } from "../components/layout/PageHero";
import { ChevronRight, Code, ExternalLink, Mail, Monitor, Smartphone, Server } from "lucide-react";
import { Link } from "react-router";

export default function TechPartnerPage() {
  return (
    <div className="bg-[#F6FBF8] min-h-screen">
      <PageHero
        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
        icon={Code}
        eyebrow="Technology Partner"
        title="Digital Excellence for Global Impact"
        subtitle="The Environmental Shapers Network platform was engineered and designed by Rizqara Tech, bringing premium digital experiences to the forefront of environmental action."
        breadcrumbs={[{ label: "Technology Partner" }]}
      >
        <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15">
          <img src="/logo-white.png" alt="ESN" className="h-9 w-auto object-contain" />
          <span className="text-white/40 text-xl">×</span>
          <img src="/rizqaratech.png" alt="Rizqara Tech" className="h-9 w-auto object-contain" />
        </div>
      </PageHero>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="text-[#4CAF50] text-sm font-bold uppercase tracking-wider mb-2">About Our Partner</div>
            <h2 className="text-gray-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              Building the Future of Digital Experiences
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Rizqara Tech is a premium software development and digital design agency. They specialize in creating high-performance, scalable, and visually stunning web and mobile applications for forward-thinking organizations.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Through their partnership with ESN, they have provided a cutting-edge digital infrastructure that empowers our global network of volunteers, donors, and partners to collaborate seamlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://www.rizqara.tech" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#0B5D3F] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0a5237] transition-all hover:scale-105 shadow-xl shadow-green-900/20">
                <ExternalLink size={18} />
                Visit www.rizqara.tech
              </a>
              <a href="mailto:rizqaratech@gmail.com" className="inline-flex items-center justify-center gap-2 bg-white text-[#0B5D3F] border-2 border-[#0B5D3F]/20 px-8 py-4 rounded-xl font-bold hover:border-[#0B5D3F] transition-all hover:shadow-lg">
                <Mail size={18} />
                rizqaratech@gmail.com
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#4CAF50]/10 rounded-2xl flex items-center justify-center mb-6">
                <Monitor className="text-[#4CAF50]" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">Web Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Premium, responsive web applications built with modern frameworks and state-of-the-art architecture.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow sm:translate-y-8">
              <div className="w-14 h-14 bg-[#173B63]/10 rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="text-[#173B63]" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">Mobile Apps</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Native and cross-platform mobile experiences designed for engagement and performance.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[#D6A95A]/10 rounded-2xl flex items-center justify-center mb-6">
                <Server className="text-[#D6A95A]" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">Cloud Solutions</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Scalable cloud infrastructure, APIs, and database design for robust enterprise solutions.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow sm:translate-y-8">
              <div className="w-14 h-14 bg-[#0B5D3F]/10 rounded-2xl flex items-center justify-center mb-6">
                <Code className="text-[#0B5D3F]" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">UI/UX Design</h3>
              <p className="text-gray-500 text-sm leading-relaxed">User-centric interface design focusing on aesthetics, accessibility, and conversion.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
