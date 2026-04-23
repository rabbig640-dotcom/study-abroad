import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  MapPin, 
  FileText, 
  Plane, 
  Home, 
  CreditCard, 
  Users, 
  ChevronRight, 
  Star, 
  Clock, 
  Shield,
  Award,
  Globe,
  CheckCircle,
  ArrowRight,
  Sparkles,
  X
} from 'lucide-react';

const Counter = ({ end, suffix, duration = 2000, animate }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!animate) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, animate]);
  
  return <span>{count}{suffix}</span>;
};

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [animateNumbers, setAnimateNumbers] = useState(false);

  useEffect(() => {
    setAnimateNumbers(true);
  }, []);

  const services = [
    { 
      id: 1,
      icon: GraduationCap, 
      title: 'University Selection', 
      desc: 'Personalized university matching based on your profile, budget, and career goals.',
      longDesc: 'We analyze your academic background, test scores, extracurricular activities, and career aspirations to find the perfect university matches. Our database includes 500+ accredited universities worldwide.',
      features: ['Profile analysis', 'University shortlisting', 'Ranking comparison', 'ROI calculation'],
      gradient: 'from-indigo-500 to-purple-500',
      stat: '95% match accuracy',
      price: 'Free Consultation'
    },
    { 
      id: 2,
      icon: BookOpen, 
      title: 'Application Support', 
      desc: 'End-to-end application assistance with document preparation and submission.',
      longDesc: 'Our expert team helps you craft compelling applications, review essays, prepare recommendation letters, and ensure all documents meet university requirements.',
      features: ['Essay editing', 'LOR guidance', 'Document verification', 'Deadline tracking'],
      gradient: 'from-purple-500 to-pink-600',
      stat: '10,000+ applications processed',
      price: 'Starting at $99'
    },
    { 
      id: 3,
      icon: MapPin, 
      title: 'Visa Guidance', 
      desc: 'Expert visa counseling and interview preparation for successful approval.',
      longDesc: 'Navigate the complex visa process with our step-by-step guidance. We help with documentation, financial proof, interview preparation, and visa application submission.',
      features: ['Visa documentation', 'Interview coaching', 'Financial planning', 'Travel guidance'],
      gradient: 'from-indigo-500 to-indigo-600',
      stat: '98% visa success rate',
      price: 'Varies by country'
    },
    { 
      id: 4,
      icon: FileText, 
      title: 'Scholarship Assistance', 
      desc: 'Find and apply for scholarships to reduce your education costs.',
      longDesc: 'Access our exclusive scholarship database and get personalized recommendations. We help identify opportunities, prepare applications, and maximize your chances of securing funding.',
      features: ['Scholarship matching', 'Application help', 'Essay review', 'Deadline alerts'],
      gradient: 'from-purple-500 to-indigo-600',
      stat: '$10M+ secured',
      price: 'Free with package'
    },
    { 
      id: 5,
      icon: Plane, 
      title: 'Pre-departure Support', 
      desc: 'Travel arrangements, accommodation booking, and cultural orientation.',
      longDesc: 'Get ready for your international journey with our comprehensive pre-departure services including flight booking, accommodation assistance, banking help, and cultural training.',
      features: ['Flight booking', 'Accommodation', 'Banking setup', 'Cultural training'],
      gradient: 'from-indigo-500 to-purple-500',
      stat: '5000+ students placed',
      price: 'Custom quote'
    },
    { 
      id: 6,
      icon: Home, 
      title: 'Accommodation Services', 
      desc: 'Safe and affordable housing options near your university campus.',
      longDesc: 'Find the perfect place to live with our verified accommodation partners. Choose from dorms, shared apartments, or homestays that fit your budget and preferences.',
      features: ['Verified listings', 'Virtual tours', 'Roommate matching', 'Lease assistance'],
      gradient: 'from-purple-500 to-pink-600',
      stat: '2000+ accommodations',
      price: 'Free service'
    },
    { 
      id: 7,
      icon: CreditCard, 
      title: 'Education Loans', 
      desc: 'Assistance with education loan applications from leading banks.',
      longDesc: 'Get help navigating education loan processes, comparing interest rates, and preparing documentation for bank approval. We partner with major financial institutions.',
      features: ['Bank comparison', 'Documentation help', 'Interest rate negotiation', 'Repayment planning'],
      gradient: 'from-indigo-500 to-indigo-600',
      stat: '5+ banking partners',
      price: 'No hidden fees'
    },
    { 
      id: 8,
      icon: Users, 
      title: 'Career Counseling', 
      desc: 'Guidance on career paths, internships, and job placements after graduation.',
      longDesc: 'Plan your future career with our expert counselors. Get guidance on course selection, internship opportunities, resume building, and job placement assistance.',
      features: ['Career assessment', 'Resume building', 'Interview prep', 'Job placement'],
      gradient: 'from-purple-500 to-indigo-600',
      stat: '90% job placement',
      price: 'Included'
    }
  ];

  const processSteps = [
    { step: '01', title: 'Free Consultation', desc: 'Discuss your goals and aspirations', icon: Users, duration: '30 mins' },
    { step: '02', title: 'Profile Assessment', desc: 'Evaluate your academic background', icon: CheckCircle, duration: '1-2 days' },
    { step: '03', title: 'University Selection', desc: 'Choose from our partner universities', icon: GraduationCap, duration: '1 week' },
    { step: '04', title: 'Application & Visa', desc: 'We handle all paperwork', icon: FileText, duration: '2-3 weeks' },
    { step: '05', title: 'Pre-departure', desc: 'Travel and accommodation setup', icon: Plane, duration: '1 month' },
    { step: '06', title: 'Fly Abroad', desc: 'Start your journey with confidence', icon: Globe, duration: 'Ready!' }
  ];

  const stats = [
    { value: 5000, label: 'Students Placed', icon: Users, suffix: '+' },
    { value: 98, label: 'Visa Success Rate', icon: Shield, suffix: '%' },
    { value: 50, label: 'Partner Universities', icon: Award, suffix: '+' },
    { value: 20, label: 'Countries', icon: Globe, suffix: '+' }
  ];

  return (
    <div className="pt-32 pb-20 px-4 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 animate-slideInLeft">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mr-2" />
            <span className="text-indigo-700 dark:text-indigo-300 font-semibold text-sm">What We Offer</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Our <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Comprehensive support from application to arrival - we're with you every step of the way
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 animate-slideInLeft animation-delay-200">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="inline-flex p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl mb-4">
                <stat.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                <Counter end={stat.value} suffix={stat.suffix} animate={animateNumbers} />
              </div>
              <div className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="group relative animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.05}s` }}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-slate-200 dark:border-slate-700"
                   onClick={() => setSelectedService(service)}>
                {/* Icon */}
                <div className={`bg-gradient-to-br ${service.gradient} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">{service.desc}</p>
                
                {/* Stats Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{service.stat}</span>
                </div>
                
                {/* Features Preview */}
                <div className="space-y-1 mb-4">
                  {service.features.slice(0, 2).map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <CheckCircle className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{service.price}</span>
                  <button className="text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-20 animate-slideInLeft animation-delay-400">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              How It <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">Simple 6-step process to your study abroad dream</p>
          </div>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-600 to-purple-600 hidden md:block"></div>
            
            <div className="space-y-8">
              {processSteps.map((step, idx) => (
                <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Icon */}
                  <div className="absolute left-0 md:relative md:left-auto w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl z-10 shadow-lg">
                    {step.step}
                  </div>
                  
                  {/* Content */}
                  <div className={`ml-20 md:ml-0 flex-1 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 ${idx % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <step.icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                          <h3 className="text-xl font-bold text-slate-800 dark:text-white">{step.title}</h3>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400">{step.desc}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                        <Clock className="h-4 w-4" />
                        <span>{step.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white mb-20 shadow-xl animate-slideInLeft animation-delay-600">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose GlobalStudy?</h2>
            <p className="text-xl text-indigo-100">We're committed to your success</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="inline-flex p-4 bg-white/10 backdrop-blur-md rounded-xl mb-4 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">10+ Years Experience</h3>
              <p className="text-indigo-100">Trusted by students worldwide for over a decade</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="inline-flex p-4 bg-white/10 backdrop-blur-md rounded-xl mb-4 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Counselors</h3>
              <p className="text-indigo-100">Certified professionals with international experience</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="inline-flex p-4 bg-white/10 backdrop-blur-md rounded-xl mb-4 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Transparency</h3>
              <p className="text-indigo-100">No hidden fees, honest guidance throughout</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-slideInLeft animation-delay-800">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
            Get a free consultation with our expert counselors today
          </p>
          <Link to="/contact">
            <button className="group relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <span className="relative z-10 flex items-center gap-2">
                Book Free Consultation
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </Link>
        </div>
      </div>

      {/* Modal for Service Details */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setSelectedService(null)}>
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
            <div className={`bg-gradient-to-br ${selectedService.gradient} p-6 text-white rounded-t-2xl`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <selectedService.icon className="h-8 w-8" />
                  <h3 className="text-2xl font-bold">{selectedService.title}</h3>
                </div>
                <button onClick={() => setSelectedService(null)} className="text-white hover:opacity-80 transition">
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">{selectedService.longDesc}</p>
              
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Key Features:</h4>
              <div className="grid md:grid-cols-2 gap-3 mb-6">
                {selectedService.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
                    <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Success Rate</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{selectedService.stat}</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Pricing</div>
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{selectedService.price}</div>
                  </div>
                </div>
              </div>
              
              <Link to="/contact">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                  Get Started with {selectedService.title}
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Services;