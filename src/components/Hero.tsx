import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowDown, Code, Brain, Database } from 'lucide-react';
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    "Full Stack Developer",
    "AI/ML Specialist", 
    "Problem Solver",
    "Tech Innovator"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="glass-card p-4 rounded-xl">
          <Code className="w-8 h-8 text-primary" />
        </div>
      </div>
      <div className="absolute top-40 right-10 animate-float" style={{ animationDelay: '2s' }}>
        <div className="glass-card p-4 rounded-xl">
          <Brain className="w-8 h-8 text-accent" />
        </div>
      </div>
      <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: '4s' }}>
        <div className="glass-card p-4 rounded-xl">
          <Database className="w-8 h-8 text-primary" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-foreground">Hi, I'm a</span>
            <span className="block bg-gradient-primary bg-clip-text text-transparent typing-animation">
              {roles[currentRole]}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Self-driven Computer Science undergraduate passionate about designing and implementing 
            impactful AI-driven technology solutions. Building scalable applications with the MERN stack 
            and cutting-edge ML technologies.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Button size="lg" className="bg-gradient-primary hover-glow text-lg px-8 py-6">
            <Mail className="w-5 h-5 mr-2" />
            Get In Touch
          </Button>
          <Button variant="outline" size="lg" className="hover-glow text-lg px-8 py-6">
            View My Work
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-12">
          <a 
            href="#" 
            className="glass-card p-4 rounded-full hover-glow transition-all duration-300 hover:text-primary"
          >
            <Github className="w-6 h-6" />
          </a>
          <a 
            href="#" 
            className="glass-card p-4 rounded-full hover-glow transition-all duration-300 hover:text-primary"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="#" 
            className="glass-card p-4 rounded-full hover-glow transition-all duration-300 hover:text-primary"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToAbout}
          className="animate-bounce hover:text-primary transition-colors duration-300"
        >
          <ArrowDown className="w-8 h-8 mx-auto" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden lg:flex space-x-8">
        <div className="glass-card p-6 rounded-xl text-center hover-scale">
          <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">5+</div>
          <div className="text-sm text-muted-foreground">Projects</div>
        </div>
        <div className="glass-card p-6 rounded-xl text-center hover-scale">
          <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">2+</div>
          <div className="text-sm text-muted-foreground">Internships</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;