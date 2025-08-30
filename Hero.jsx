import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Camera, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
const Hero = () => {
  const handleGetStarted = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  const handleViewWork = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/15 rounded-full blur-3xl floating-animation"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/15 rounded-full blur-3xl floating-animation" style={{
        animationDelay: '2s'
      }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-400/15 rounded-full blur-3xl floating-animation" style={{
        animationDelay: '4s'
      }}></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="text-center lg:text-left">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="flex items-center justify-center lg:justify-start space-x-2 mb-6">
              <Star className="h-5 w-5 text-yellow-300 fill-current" />
              <span className="text-yellow-300 font-semibold">Premium Photography Studio</span>
              <Star className="h-5 w-5 text-yellow-300 fill-current" />
            </motion.div>

            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3
          }} className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">Transform</span>
              <br />
              Your Products Into
              <br />
              <span className="text-white text-shadow">Visual Stories</span>
            </motion.h1>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4
          }} className="text-xl text-gray-300 mb-8 max-w-2xl">
              Professional product photography that captures attention, drives sales, and elevates your brand. From e-commerce to lifestyle shoots, we make your products shine.
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5
          }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button onClick={handleGetStarted} size="lg" className="bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-blue-400/25 transition-all duration-300 group">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button onClick={handleViewWork} variant="outline" size="lg" className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm">
                View Our Work
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.6
          }} className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold gradient-text">500+</div>
                <div className="text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold gradient-text">98%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold gradient-text">24h</div>
                <div className="text-gray-400">Quick Turnaround</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-3xl blur-xl"></div>
              <div className="relative glass-effect rounded-3xl p-8 hover-lift">
                <img alt="Professional product photography setup with camera and lighting equipment" className="w-full h-96 object-cover rounded-2xl" src="https://horizons-cdn.hostinger.com/6e6ea77d-8f58-4003-a16d-db13a1ae5a3d/generated-image-august-29-2025---7_36pm-owF7A.jpeg" />
                
                {/* Floating Elements */}
                <motion.div animate={{
                y: [-10, 10, -10]
              }} transition={{
                duration: 4,
                repeat: Infinity
              }} className="absolute -top-4 -right-4 glass-effect rounded-full p-4">
                  <Camera className="h-8 w-8 text-blue-300" />
                </motion.div>
                
                <motion.div animate={{
                y: [10, -10, 10]
              }} transition={{
                duration: 3,
                repeat: Infinity
              }} className="absolute -bottom-4 -left-4 glass-effect rounded-full p-4">
                  <Zap className="h-8 w-8 text-yellow-300" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;