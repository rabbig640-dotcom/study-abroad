import React, { useState, useEffect } from 'react';
import { ChevronRight, Star, Play, Award, Users, Globe, ArrowRight, Sparkles } from 'lucide-react';

const rotatingWords = ['Dreams', 'Goals', 'Future', 'Success'];

const stats = [
  { icon: Users, value: '5000+', label: 'Happy Students', color: 'text-indigo-600 dark:text-indigo-400' },
  { icon: Award, value: '50+', label: 'Partner Universities', color: 'text-purple-600 dark:text-purple-400' },
  { icon: Globe, value: '20+', label: 'Countries', color: 'text-indigo-500 dark:text-indigo-400' }
];

const floatingIcons = [
 
  { icon: Award, delay: '2s', top: '70%', left: '85%' },
  { icon: Users, delay: '4s', top: '85%', left: '15%' },
  { icon: Globe, delay: '1s', top: '20%', left: '90%' }
];

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/50 transition-colors duration-500">
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 dark:bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-300 dark:bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse delay-2000"></div>

      {/* Floating Icons */}
      {floatingIcons.map((item, idx) => (
        <div
          key={idx}
          className="absolute hidden lg:block animate-float"
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
            animationDuration: '6s'
          }}
        >
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full p-3 shadow-lg border border-slate-200 dark:border-slate-700">
            <item.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
      ))}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 animate-slideInLeft">
              <div className="px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full shadow-sm border border-indigo-200 dark:border-indigo-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                  <span className="text-indigo-700 dark:text-indigo-300 font-semibold text-sm">
                    Your Global Education Partner
                  </span>
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 animate-slideInLeft animation-delay-200">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white leading-tight">
                Study Abroad & 
                <div className="relative inline-block ml-3">
                  <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                    {rotatingWords[currentWord]}
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full animate-pulse"></div>
                </div>
              </h1>
            </div>

            {/* Description */}
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed animate-slideInLeft animation-delay-400">
              Your gateway to top universities worldwide. Expert guidance for admissions, 
              visas, and scholarships. Join <span className="font-semibold text-indigo-600 dark:text-indigo-400">5000+</span> successful students 
              who achieved their dreams with us.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slideInLeft animation-delay-600">
              <button 
                className="relative overflow-hidden group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <span className="relative z-10">Start Your Journey</span>
                <ChevronRight className={`h-5 w-5 relative z-10 transition-all duration-300 ${isHovering ? 'translate-x-1' : ''}`} />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
              
              <button className="group bg-white dark:bg-slate-800 border-2 border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                Book Free Consultation
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
              </button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 dark:border-slate-800 animate-slideInLeft animation-delay-800">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center group cursor-pointer">
                  <div className="flex justify-center mb-2">
                    <stat.icon className={`h-6 w-6 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 pt-4 flex-wrap animate-slideInLeft animation-delay-1000">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i} 
                    src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i}.jpg`} 
                    alt="Student" 
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-md hover:scale-110 transition-transform duration-300 cursor-pointer"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">4.9</span> Rating (2,345 reviews)
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Image Section */}
          <div className="relative animate-slideInRight">
            {/* Main Image Card */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                <img 
                  src="https://img.freepik.com/premium-photo/cheerful-brunette-student-girl-with-black-backpack-holds-books-modern-building_255667-591.jpg"
                  alt="Students studying abroad"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full p-5 shadow-xl hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Card 1 - Success Rate */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 animate-bounce-slow border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-full p-2">
                  <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">95%</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Visa Success Rate</div>
                </div>
              </div>
            </div>

            {/* Floating Card 2 - Scholarship */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 animate-bounce-slow animation-delay-1000 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 dark:bg-amber-900/30 rounded-full p-2">
                  <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">$10M+</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Scholarships Awarded</div>
                </div>
              </div>
            </div>

            {/* Live Counter Badge */}
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white dark:bg-slate-800 rounded-lg shadow-lg p-3 animate-pulse-slow hidden lg:block border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full absolute top-0"></div>
                </div>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">156 students online</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-indigo-400 dark:border-indigo-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-indigo-400 dark:bg-indigo-500 rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 200% 200%;
        }
        
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
        
        .animate-bounce-slow {
          animation: bounce 3s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;