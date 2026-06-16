import React, { useState, useEffect } from 'react';




// --- IMAGE IMPORTS ---
// Tumi jodi kono image er format (.jpg/.png) bhul dekho, ekhane change kore nio.
import logoWhite from './img/logo-white.png';
import banner1 from './img/banner1.jpg'; 
import mteam from './img/mteam.png';

// How We Work Images
import p1 from './img/p1.png';
import p2 from './img/p2.png';
import p3 from './img/p3.png';

// Services Icons
import s1 from './img/s1.png';
import s2 from './img/s2.png';
import s3 from './img/s3.png';
import s4 from './img/s4.png';
import s5 from './img/s5.png';

// Tech Stack Logos
import dotnet from './img/dotnet.png';
import t1 from './img/t1.png'; // MongoDB
import t2 from './img/t2.png'; // Node
import t3 from './img/t3.png'; // Android
import t4 from './img/t4.png'; // Angular
import t5 from './img/t5.png'; // HTML5
import t6 from './img/t6.png'; // SQL Server
import t7 from './img/t7.png'; // PHP

// Portfolio
import w1 from './img/w1.png'; // Buzz Moving Mockup


// --- COMPONENTS ---

const TopBar = () => (
  <div className="bg-[#111] text-gray-300 text-xs py-2 px-6 hidden md:flex justify-end gap-6 z-50 relative border-b border-gray-800">
    <span className="flex items-center gap-2">📞 +880 16292 70830</span>
    <span className="flex items-center gap-2">✉️ info@aannah.com</span>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll track korar jonno effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`w-full z-50 transition-all duration-300 flex justify-between items-center px-6 md:px-16 py-4 text-white backdrop-blur-md ${
        isScrolled 
          ? 'fixed top-0 bg-black/95 shadow-2xl' // Scroll korle sticky r dark hobe
          : 'absolute top-0 md:top-[33px] bg-black/40' // TopBar er niche thakbe
      }`}
    >
      <div className="w-40 md:w-52 cursor-pointer">
        <img src={logoWhite} alt="AanNah Logo" className="w-full h-auto" />
      </div>
      <ul className="hidden md:flex gap-8 text-xs font-bold tracking-widest uppercase items-center">
        <li className="hover:text-[#f97316] cursor-pointer transition">About Us</li>
        <li className="hover:text-[#f97316] cursor-pointer transition">Our Team</li>
        <li className="text-[#f97316] cursor-pointer transition">Services</li>
        <li className="hover:text-[#f97316] cursor-pointer transition">Portfolio</li>
        <li className="hover:text-[#f97316] cursor-pointer transition">Career</li>
        <li>
          <button className="bg-[#f97316] hover:bg-[#ea580c] text-white px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wide transition">
            Let's Start
          </button>
        </li>
      </ul>
    </nav>
  );
};

const Hero = () => (
  <header 
    className="relative h-screen flex flex-col items-center justify-center text-center bg-cover bg-center" 
    style={{ backgroundImage: `url(${banner1})` }}
  >
    <div className="absolute inset-0 bg-black/50"></div>
    <div className="relative z-10 text-white px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-wide drop-shadow-lg">Design. Develop. Inspire.</h1>
      <p className="text-base md:text-xl mb-10 max-w-3xl mx-auto font-light drop-shadow-md">
        We are a software company committed to taking your dreams to life with our standard products.
      </p>
      <button className="bg-transparent border-2 border-white hover:bg-white hover:text-black px-10 py-3 font-bold uppercase tracking-wider transition">
        Let's Start
      </button>
    </div>
  </header>
);

const Services = () => {
  const serviceData = [
    { img: s1, title: 'WEB DEVELOPMENT' },
    { img: s2, title: 'MOBILE APP DEVELOPMENT' },
    { img: s3, title: 'UI/UX DESIGN' },
    { img: s4, title: 'ENTERPRISE SOLUTION' },
    { img: s5, title: 'CLIENT SUPPORT' },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold uppercase tracking-widest text-black">Our Services</h2>
      </div>
      
      {/* Top Icons Row */}
      <div className="flex flex-wrap justify-center gap-10 md:gap-16 mb-16">
        {serviceData.map((service, i) => (
          <div key={i} className="flex flex-col items-center text-center w-32 group cursor-pointer">
            <div className="h-24 flex items-center justify-center mb-4 transform group-hover:-translate-y-2 transition duration-300">
               <img src={service.img} alt={service.title} className="max-h-full object-contain" />
            </div>
            <h3 className="font-bold text-xs uppercase text-gray-800">{service.title}</h3>
          </div>
        ))}
      </div>

      {/* Services Description */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 text-sm text-gray-600">
        <div>
          <h4 className="text-[#f97316] font-bold text-base mb-2 uppercase">Web Development</h4>
          <p className="leading-relaxed">We build responsive, fast, and highly secure websites tailored to your business needs. From single-page applications to complex enterprise solutions, our code is clean and scalable.</p>
        </div>
        <div>
          <h4 className="text-[#f97316] font-bold text-base mb-2 uppercase">UI/UX Design</h4>
          <p className="leading-relaxed">Our design team creates intuitive and engaging user experiences. We focus on usability, accessibility, and aesthetics to ensure your product stands out in the market.</p>
        </div>
        <div>
          <h4 className="text-[#f97316] font-bold text-base mb-2 uppercase">Mobile App Development</h4>
          <p className="leading-relaxed">Deliver seamless experiences across iOS and Android platforms. We use modern frameworks to build native-like apps that are fast, reliable, and user-friendly.</p>
        </div>
        <div>
          <h4 className="text-[#f97316] font-bold text-base mb-2 uppercase">Digital Marketing</h4>
          <p className="leading-relaxed">Boost your online presence with our data-driven digital marketing strategies. We handle SEO, social media marketing, and pay-per-click advertising to drive traffic and conversions.</p>
        </div>
      </div>
    </section>
  );
};

const MidBanner = () => (
  <section 
    className="relative py-32 md:py-48 bg-cover bg-fixed bg-center" 
    style={{ backgroundImage: `url(${mteam})` }}
  >
    <div className="absolute inset-0 bg-black/40"></div>
    <div className="relative z-10 w-full px-6 md:px-20 text-right flex justify-end">
      <h2 className="text-2xl md:text-4xl font-semibold text-white italic leading-relaxed max-w-2xl drop-shadow-lg">
        "We're a software development firm with <span className="font-bold text-white drop-shadow-xl">insanely high standards</span>."
      </h2>
    </div>
  </section>
);

const HowWeWork = () => (
  <section className="py-20 px-6 bg-white text-center">
    <h2 className="text-3xl font-extrabold uppercase tracking-widest text-black mb-16">How We Work</h2>
    <div className="flex flex-col md:flex-row justify-center items-center gap-2 max-w-6xl mx-auto">
      <img src={p1} alt="Step 1" className="w-64 md:w-80 object-contain hover:scale-105 transition-transform" />
      <img src={p2} alt="Arrow & Step 2" className="w-64 md:w-80 object-contain hover:scale-105 transition-transform" />
      <img src={p3} alt="Step 3" className="w-64 md:w-80 object-contain hover:scale-105 transition-transform" />
    </div>
  </section>
);

// --- UPDATED: Beautiful Call to Action Strip ---
const DarkStrip = () => (
  <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 py-12 px-6 border-y border-gray-800 relative overflow-hidden">
    {/* Decorative Top Glow */}
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#f97316] to-transparent opacity-60"></div>
    
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
      <div className="text-center md:text-left">
        <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide mb-2">Ready to see what we can build?</h3>
        <p className="text-gray-400 text-sm">Discover how we've helped businesses transform their digital presence.</p>
      </div>
      <button className="bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white px-10 py-4 rounded-full font-extrabold text-sm uppercase tracking-widest hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:-translate-y-1 transition-all duration-300 whitespace-nowrap">
        Explore all our Portfolio <span className="ml-2">→</span>
      </button>
    </div>
  </div>
);

const Portfolio = () => (
  <section className="py-20 px-6 bg-white">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-extrabold uppercase tracking-widest text-black">Our Work</h2>
    </div>
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-5/12 text-left">
        <h3 className="text-2xl font-extrabold text-black mb-4">Buzz Moving</h3>
        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
          Buzz Moving provides highly professional and fully insured transportation services. We built an advanced online booking and tracking software tailored to their unique operational needs.
        </p>
        <button className="text-[#f97316] font-bold hover:text-[#ea580c] flex items-center gap-2 uppercase text-sm tracking-wider">
          Explore Project <span>→</span>
        </button>
      </div>
      <div className="md:w-7/12">
        <img src={w1} alt="Buzz Moving Mockup" className="w-full object-contain" />
      </div>
    </div>
  </section>
);

// --- UPDATED: Premium Always Colorful Tech Section ---
const TechExpertise = () => {
  const techLogos = [dotnet, t1, t2, t3, t4, t5, t6, t7];
  
  return (
    <section className="py-24 px-6 bg-gray-50 text-center relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-100 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl font-extrabold uppercase tracking-widest text-black mb-4">Key Tech Expertise</h2>
          <div className="w-16 h-1 bg-[#f97316] mx-auto rounded-full"></div>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 max-w-5xl mx-auto">
          {techLogos.map((logo, index) => (
            <div 
              key={index} 
              className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-gray-100 flex items-center justify-center p-4 hover:shadow-[0_10px_30px_rgba(249,115,22,0.15)] hover:-translate-y-2 transition-all duration-300"
            >
              <img 
                src={logo} 
                alt={`Tech Stack ${index + 1}`} 
                className="max-w-full max-h-full object-contain drop-shadow-sm" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section className="py-24 bg-[#1f2937] text-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-extrabold mb-12 uppercase tracking-widest">Get In Touch</h2>
      <form className="space-y-8">
        <div className="flex flex-col md:flex-row gap-8">
          <input type="text" placeholder="First Name" className="w-full md:w-1/2 p-4 bg-transparent border-b border-gray-500 focus:outline-none focus:border-[#f97316] placeholder-gray-400 transition" />
          <input type="text" placeholder="Last Name" className="w-full md:w-1/2 p-4 bg-transparent border-b border-gray-500 focus:outline-none focus:border-[#f97316] placeholder-gray-400 transition" />
        </div>
        <input type="email" placeholder="Email" className="w-full p-4 bg-transparent border-b border-gray-500 focus:outline-none focus:border-[#f97316] placeholder-gray-400 transition" />
        <textarea placeholder="Write your message here..." rows="4" className="w-full p-4 bg-transparent border-b border-gray-500 focus:outline-none focus:border-[#f97316] placeholder-gray-400 transition resize-none"></textarea>
        <button type="submit" className="border-2 border-gray-500 text-gray-300 hover:bg-[#f97316] hover:border-[#f97316] hover:text-white px-16 py-3 font-bold uppercase tracking-widest transition mt-8">
          SEND
        </button>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#f97316] text-white pt-16 pb-8 px-6 border-t-[10px] border-[#ea580c]">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <div className="w-48 mb-6">
          <img src={logoWhite} alt="AanNah Logo" className="w-full h-auto drop-shadow-md" />
        </div>
        <p className="text-sm opacity-95 leading-relaxed pr-4 font-medium">Empowering businesses with cutting-edge software solutions. We bring your vision to life through innovation and dedication.</p>
      </div>
      
      <div>
        <h4 className="font-extrabold text-lg mb-6 uppercase tracking-wider text-black">Quick Links</h4>
        <ul className="space-y-3 text-sm font-semibold">
          <li className="cursor-pointer hover:text-black transition">About Us</li>
          <li className="cursor-pointer hover:text-black transition">Our Team</li>
          <li className="cursor-pointer hover:text-black transition">Services</li>
          <li className="cursor-pointer hover:text-black transition">Career</li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-extrabold text-lg mb-6 uppercase tracking-wider text-black">Our Services</h4>
        <ul className="space-y-3 text-sm font-semibold">
          <li className="cursor-pointer hover:text-black transition">Web Development</li>
          <li className="cursor-pointer hover:text-black transition">Mobile App Development</li>
          <li className="cursor-pointer hover:text-black transition">Digital Marketing</li>
          <li className="cursor-pointer hover:text-black transition">UI/UX Design</li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-extrabold text-lg mb-6 uppercase tracking-wider text-black">Development Center</h4>
        <p className="text-sm opacity-95 mb-2 font-semibold">House-23, Road-4, Block-A,<br/>Banani, Dhaka-1213, Bangladesh</p>
        <p className="text-sm opacity-95 font-semibold mt-4">Phone: +880 16292 70830</p>
        <p className="text-sm opacity-95 font-semibold">Email: info@aannah.com</p>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-orange-300 flex flex-col md:flex-row justify-between items-center text-xs font-bold opacity-90">
      <p>© {new Date().getFullYear()} AanNah!. All rights reserved.</p>
      <div className="space-x-4 mt-4 md:mt-0">
        <span className="cursor-pointer hover:text-black">Terms</span>
        <span>|</span>
        <span className="cursor-pointer hover:text-black">Privacy Policy</span>
        <span>|</span>
        <span className="cursor-pointer hover:text-black">Sitemap</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans antialiased bg-white selection:bg-[#1f2937] selection:text-white">
      <TopBar />
      <Navbar />
      <Hero />
      <Services />
      <MidBanner />
      <HowWeWork />
      <DarkStrip />
      <Portfolio />
      <TechExpertise />
      <Contact />
      <Footer />
    </div>
  );
}