import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  GraduationCap, 
  Shield, 
  Globe, 
  TrendingUp, 
  Award, 
  Clock,
  Star,
  Heart,
  ThumbsUp
} from 'lucide-react';

const Stats = () => {
  const [counts, setCounts] = useState({
    students: 0,
    universities: 0,
    visaRate: 0,
    countries: 0,
    scholarships: 0,
    satisfaction: 0
  });
  
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { 
      id: 'students',
      icon: Users, 
      end: 5000, 
      label: 'Happy Students', 
      suffix: '+',
      gradient: 'from-indigo-400 to-indigo-600',
      description: 'Successfully placed worldwide'
    },
    { 
      id: 'universities',
      icon: GraduationCap, 
      end: 50, 
      label: 'Partner Universities', 
      suffix: '+',
      gradient: 'from-violet-400 to-violet-600',
      description: 'Top-ranked institutions'
    },
    { 
      id: 'visaRate',
      icon: Shield, 
      end: 95, 
      label: 'Visa Success Rate', 
      suffix: '%',
      gradient: 'from-indigo-400 to-violet-600',
      description: 'Highest approval rate'
    },
    { 
      id: 'countries',
      icon: Globe, 
      end: 20, 
      label: 'Countries', 
      suffix: '+',
      gradient: 'from-violet-400 to-indigo-600',
      description: 'Study destinations'
    },
    { 
      id: 'scholarships',
      icon: Award, 
      end: 10, 
      label: 'Million $ Scholarships', 
      suffix: 'M+',
      gradient: 'from-indigo-400 to-indigo-600',
      description: 'Secured for students',
      value: '10M+'
    },
    { 
      id: 'satisfaction',
      icon: Star, 
      end: 98, 
      label: 'Student Satisfaction', 
      suffix: '%',
      gradient: 'from-violet-400 to-violet-600',
      description: 'Excellent service rating'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const interval = 16; // ~60fps
    const steps = duration / interval;

    const timers = stats.map((stat) => {
      let currentStep = 0;
      const increment = stat.end / steps;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setCounts(prev => ({ ...prev, [stat.id]: stat.end }));
          clearInterval(timer);
        } else {
          setCounts(prev => ({ 
            ...prev, 
            [stat.id]: Math.floor(increment * currentStep)
          }));
        }
      }, interval);

      return timer;
    });

    return () => timers.forEach(timer => clearInterval(timer));
  }, [isVisible]);

  const formatNumber = (num, id) => {
    if (id === 'scholarships') {
      return counts[id] >= 10 ? `${Math.floor(counts[id] / 10)}M+` : `${counts[id]}+`;
    }
    return counts[id];
  };

  return (
    <section ref={sectionRef} className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/20 rounded-full animate-float"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur rounded-full mb-4">
            <TrendingUp className="h-4 w-4 text-white mr-2" />
            <span className="text-white font-semibold text-sm">Our Impact in Numbers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transforming Lives Through
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
              Indigo Education
            </span>
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            We take pride in our achievements and the success of our students
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              style={{
                animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s forwards`,
                opacity: 0
              }}
            >
              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                {/* Icon */}
                <div className={`inline-flex p-3 bg-gradient-to-br ${stat.gradient} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                
                {/* Number */}
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {isVisible ? (
                    stat.id === 'scholarships' ? (
                      <span>{formatNumber(stat.end, stat.id)}</span>
                    ) : (
                      <span>
                        {counts[stat.id]}
                        {stat.suffix}
                      </span>
                    )
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                
                {/* Label */}
                <div className="text-lg font-semibold text-white mb-1">
                  {stat.label}
                </div>
                
                {/* Description */}
                <div className="text-sm text-blue-100">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-white/20">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart className="h-5 w-5 text-pink-300" />
              <span className="text-white font-semibold">100% Transparency</span>
            </div>
            <p className="text-blue-100 text-sm">No hidden fees, honest guidance</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-yellow-300" />
              <span className="text-white font-semibold">24/7 Student Support</span>
            </div>
            <p className="text-blue-100 text-sm">Always here to help you</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <ThumbsUp className="h-5 w-5 text-green-300" />
              <span className="text-white font-semibold">Money-back Guarantee</span>
            </div>
            <p className="text-blue-100 text-sm">Risk-free consultation</p>
          </div>
        </div>

        {/* Testimonial Badge */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i}.jpg`}
                  alt="Student"
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <div className="text-white">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-sm text-blue-100">Rated 4.9/5 by 2000+ students</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-10px) translateX(5px);
          }
          75% {
            transform: translateY(10px) translateX(-5px);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default Stats;