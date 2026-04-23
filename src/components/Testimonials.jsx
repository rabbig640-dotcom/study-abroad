import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause, MapPin, Calendar, Award, Users, ThumbsUp, Sparkles, MessageCircle, ExternalLink, X } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);
  const carouselRef = useRef(null);
  
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      country: 'USA',
      university: 'Harvard University',
      course: 'MBA',
      year: '2023',
      text: 'GlobalStudy made my dream of studying at Harvard a reality. Their guidance throughout the application process was invaluable. From essay editing to interview preparation, they were with me every step of the way. I couldn\'t have done it without their expert team!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      achievement: 'Full scholarship recipient',
      social: '@priya_sharma',
      date: 'March 2024'
    },
    {
      id: 2,
      name: 'Michael Chen',
      country: 'UK',
      university: 'University of Oxford',
      course: 'Computer Science',
      year: '2023',
      text: 'The visa assistance was exceptional. I couldn\'t have done it without their expert team. They helped me navigate the complex UK visa process and I got my visa approved in record time. Their pre-departure orientation was also very helpful.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      achievement: 'Visa approved in 2 weeks',
      social: '@michael_chen',
      date: 'February 2024'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      country: 'Canada',
      university: 'University of Toronto',
      course: 'Public Health',
      year: '2024',
      text: 'From university selection to accommodation, they helped me every step of the way. Their scholarship guidance helped me secure $20,000 in funding. The team is incredibly supportive and responsive to all my queries.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/45.jpg',
      achievement: '$20,000 scholarship secured',
      social: '@sarah_johnson',
      date: 'January 2024'
    },
    {
      id: 4,
      name: 'Ahmed Khan',
      country: 'Australia',
      university: 'University of Melbourne',
      course: 'Engineering',
      year: '2023',
      text: 'The team at GlobalStudy is incredibly professional and supportive. They found the perfect university match for my profile and budget. I\'m now living my dream in Australia! Their career counseling helped me land a great internship.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
      achievement: 'Top engineering intern',
      social: '@ahmed_khan',
      date: 'December 2023'
    },
    {
      id: 5,
      name: 'Emma Wilson',
      country: 'Germany',
      university: 'Technical University of Munich',
      course: 'Data Science',
      year: '2024',
      text: 'Thanks to GlobalStudy, I\'m studying at one of Europe\'s best universities for free! They guided me through the German application process and helped with my blocked account setup. Their attention to detail is remarkable.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/89.jpg',
      achievement: 'Full tuition waiver',
      social: '@emma_wilson',
      date: 'November 2023'
    },
    {
      id: 6,
      name: 'David Lee',
      country: 'France',
      university: 'HEC Paris',
      course: 'International Business',
      year: '2023',
      text: 'The pre-departure orientation was extremely helpful. I felt prepared and confident when I arrived in France. GlobalStudy truly cares about their students success. They even helped me find affordable accommodation near campus.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/47.jpg',
      achievement: 'Dean\'s list student',
      social: '@david_lee',
      date: 'October 2023'
    },
    {
      id: 7,
      name: 'Maria Garcia',
      country: 'Spain',
      university: 'IE Business School',
      course: 'Marketing',
      year: '2024',
      text: 'The personalized attention I received was amazing. They helped me craft the perfect application and prepared me for interviews. I got accepted into my dream school! Their network of alumni is incredibly valuable.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/23.jpg',
      achievement: 'Top marketing graduate',
      social: '@maria_garcia',
      date: 'September 2023'
    },
    {
      id: 8,
      name: 'James Wilson',
      country: 'Singapore',
      university: 'National University of Singapore',
      course: 'Business Analytics',
      year: '2024',
      text: 'GlobalStudy\'s expertise in Asian universities is unmatched. They helped me navigate the application process and secure admission to one of Asia\'s top universities. Highly recommend their services!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/91.jpg',
      achievement: 'Research assistant position',
      social: '@james_wilson',
      date: 'August 2023'
    }
  ];

  const stats = [
    { icon: Users, value: '5000+', label: 'Happy Students' },
    { icon: Star, value: '4.9', label: 'Average Rating', suffix: '/5' },
    { icon: ThumbsUp, value: '98%', label: 'Would Recommend' },
    { icon: Award, value: '50+', label: 'Partner Universities' }
  ];

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const start = currentIndex;
    const end = start + visibleCount;
    if (end <= testimonials.length) {
      return testimonials.slice(start, end);
    } else {
      return [...testimonials.slice(start), ...testimonials.slice(0, end - testimonials.length)];
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 animate-slideInLeft">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mr-2" />
            <span className="text-indigo-700 dark:text-indigo-300 font-semibold text-sm">Real Stories, Real Success</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Student <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Success Stories</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Join thousands of students who achieved their study abroad dreams with GlobalStudy
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-slideInLeft animation-delay-200">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="inline-flex p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl mb-4">
                <stat.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                {stat.value}{stat.suffix || ''}
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Video Testimonial */}
        <div className="mb-16 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl overflow-hidden shadow-xl animate-slideInLeft animation-delay-400">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 text-white">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="h-5 w-5" />
                <span className="text-sm font-semibold">FEATURED STORY</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">From Application to Graduation</h3>
              <p className="text-indigo-100 mb-6">Watch how GlobalStudy helped Priya achieve her dream of studying at Harvard University</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Priya" className="w-12 h-12 rounded-full border-2 border-white" />
                  <div>
                    <div className="font-semibold">Priya Sharma</div>
                    <div className="text-sm text-indigo-100">Harvard University '23</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative bg-black/20 flex items-center justify-center p-8">
              <div className="relative group cursor-pointer">
                <img 
                  src="https://images.pexels.com/photos/27623233/pexels-photo-27623233.jpeg"
                  alt="Video thumbnail"
                  className="rounded-xl shadow-2xl w-full h-48 md:h-auto object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 text-indigo-600 fill-indigo-600 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="mb-16 animate-slideInLeft animation-delay-600">
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">What Our Students Say</h2>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="p-2.5 bg-white dark:bg-slate-800 rounded-full shadow hover:shadow-lg transition border border-slate-200 dark:border-slate-700"
              >
                {isAutoPlaying ? <Pause className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /> : <Play className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
              </button>
              <button 
                onClick={prevTestimonial}
                className="p-2.5 bg-white dark:bg-slate-800 rounded-full shadow hover:shadow-lg transition border border-slate-200 dark:border-slate-700"
              >
                <ChevronLeft className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              </button>
              <button 
                onClick={nextTestimonial}
                className="p-2.5 bg-white dark:bg-slate-800 rounded-full shadow hover:shadow-lg transition border border-slate-200 dark:border-slate-700"
              >
                <ChevronRight className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial, idx) => (
              <div 
                key={testimonial.id}
                className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-slate-200 dark:border-slate-700 animate-fadeInUp"
                style={{ animationDelay: `${idx * 0.1}s` }}
                onClick={() => setSelectedTestimonial(testimonial)}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-indigo-200 dark:text-indigo-800 mb-4" />
                
                {/* Testimonial Text */}
                <p className="text-slate-600 dark:text-slate-400 mb-6 italic line-clamp-4">"{testimonial.text}"</p>
                
                {/* User Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100 dark:border-indigo-800"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-slate-900 dark:text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{testimonial.university}</div>
                  </div>
                </div>
                
                {/* Achievement Badge */}
                <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <Award className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{testimonial.achievement}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 ${
                  idx === currentIndex 
                    ? 'w-8 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full' 
                    : 'w-2 h-2 bg-slate-300 dark:bg-slate-600 rounded-full hover:bg-slate-400 dark:hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="mb-16 animate-slideInLeft animation-delay-800">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            More Success Stories
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.slice(0, 8).map((testimonial, idx) => (
              <div 
                key={testimonial.id}
                className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow hover:shadow-lg transition-all duration-300 cursor-pointer group border border-slate-200 dark:border-slate-700 animate-fadeInUp"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => setSelectedTestimonial(testimonial)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-sm text-slate-800 dark:text-white">{testimonial.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{testimonial.university}</div>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-2">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <ExternalLink className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl animate-slideInLeft animation-delay-1000">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Write Your Success Story?</h3>
          <p className="text-indigo-100 mb-6">Join thousands of students who achieved their study abroad dreams with us</p>
          <Link to="/contact">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              Start Your Journey Today
            </button>
          </Link>
        </div>
      </div>

      {/* Modal for Detailed Testimonial */}
      {selectedTestimonial && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setSelectedTestimonial(null)}>
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 text-white rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img src={selectedTestimonial.image} alt={selectedTestimonial.name} className="w-16 h-16 rounded-full border-4 border-white" />
                  <div>
                    <h3 className="text-2xl font-bold">{selectedTestimonial.name}</h3>
                    <p className="text-indigo-100">{selectedTestimonial.university}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedTestimonial(null)} className="text-white hover:opacity-80 transition">
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-400">{selectedTestimonial.country}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-400">Class of {selectedTestimonial.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-400">{selectedTestimonial.social}</span>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(selectedTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">"{selectedTestimonial.text}"</p>
              
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-semibold text-emerald-900 dark:text-emerald-300">Achievement</span>
                </div>
                <p className="text-emerald-800 dark:text-emerald-300">{selectedTestimonial.achievement}</p>
              </div>
              
              <div className="flex gap-3">
                <Link to="/contact">
                  <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    Share Your Story
                  </button>
                </Link>
                <button className="border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 px-6 py-2 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                  Read More Stories
                </button>
              </div>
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
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Testimonials;