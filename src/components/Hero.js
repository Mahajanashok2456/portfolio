'use client';

import Link from 'next/link';
import RotatingText from './RotatingText';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch('/api/site-config?section=hero');
        const data = await res.json();
        if (data.success && data.data) {
          setConfig(data.data);
        }
      } catch (error) {
        console.error('Error fetching hero config:', error);
      }
    };
    fetchConfig();
  }, []);

  const heading = config?.heading || "FULL STACK DEV & <br className='hidden sm:block' /> AI ENGINEER";
  const subheading = config?.subheading || "Building scalable SaaS solutions and intelligent AI pipelines with modern technologies.";
  const tags = config?.tags || ['PYTHON', 'REACT', 'NEXT.JS', 'FASTAPI', 'AI / ML', 'RAG', 'MONGODB', 'LLMs'];

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-white px-6 md:px-16 lg:px-24 pt-24 pb-16">

      <div className="max-w-[1000px] w-full mx-auto text-center z-10">
        {/* Content */}
        <div className="flex flex-col items-center">
          <div className="flex justify-center mb-8">
            <RotatingText
              texts={tags}
              mainClassName="text-black font-bold uppercase tracking-[0.3em] text-xs md:text-sm"
              staggerFrom={"last"}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={3000}
            />
          </div>
          
          <p className="text-xs md:text-sm font-bold text-black/40 uppercase tracking-[0.5em] mb-6">
            Hi, I&apos;m Mahajan Ashok
          </p>
          
          <h1 
            className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-black text-black tracking-tighter mb-10 uppercase leading-[0.9] text-center"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          
          <p className="text-lg md:text-2xl text-black/60 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            {subheading}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 text-[0.6rem] md:text-xs font-bold uppercase tracking-widest text-black/30 mb-16">
            <span>1+ Years Experience</span>
            <span className="w-1 h-1 bg-black/20 rounded-full"></span>
            <span>20+ Projects Shipped</span>
            <span className="w-1 h-1 bg-black/20 rounded-full"></span>
            <span>Remote / Global Hire</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link
              href="/projects"
              className="group relative inline-flex items-center justify-center px-10 py-5 bg-black text-white font-bold uppercase tracking-widest text-sm overflow-hidden transition-all duration-300 hover:bg-black/80"
            >
              View My Projects
            </Link>
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center px-10 py-5 border border-black/10 text-black font-bold uppercase tracking-widest text-sm overflow-hidden transition-all duration-300 hover:border-black"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
