import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  GraduationCap, 
  DollarSign, 
  Calendar, 
  Globe, 
  Star, 
  Users, 
  Award,
  TrendingUp,
  BookOpen,
  Heart,
  ChevronRight,
  Filter,
  Search,
  X,
  Sparkles,
  Clock,
  Shield,
  Plane,
  Home,
  Coffee,
  PartyPopper,
  CheckCircle
} from 'lucide-react';

const Destinations = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const countries = [
    {
      id: 1,
      name: 'USA',
      flag: '🇺🇸',
      code: 'US',
      universities: '400+',
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Home to the world\'s top universities, offering diverse programs and research opportunities. The USA leads in innovation, technology, and academic excellence with over 4,000 accredited institutions.',
      avgTuition: '$25,000 - $55,000/year',
      livingCost: '$10,000 - $18,000/year',
      intakes: ['Fall (Aug-Sep)', 'Spring (Jan)', 'Summer (May)'],
      popularCourses: ['Computer Science', 'Business', 'Engineering', 'Medicine', 'Data Science'],
      requirements: {
        exams: ['SAT/ACT', 'TOEFL/IELTS', 'GRE/GMAT'],
        documents: ['Transcripts', 'SOP', 'LORs', 'Resume'],
        visa: 'F-1 Student Visa'
      },
      scholarships: ['Fulbright', 'University-specific', 'Need-based'],
      workPermit: 'OPT up to 36 months for STEM',
      ranking: '#1 Study Destination',
      studentsCount: '1.1M+ International Students',
      topUniversities: [
        { name: 'Harvard University', ranking: '#1', location: 'Massachusetts' },
        { name: 'Stanford University', ranking: '#2', location: 'California' },
        { name: 'MIT', ranking: '#3', location: 'Massachusetts' }
      ],
      benefits: ['World-class education', 'Research opportunities', 'Cultural diversity', 'Career prospects']
    },
    {
      id: 2,
      name: 'UK',
      flag: '🇬🇧',
      code: 'UK',
      universities: '150+',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1520986606214-8b456906c813?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Rich academic heritage with shorter course durations and world-renowned degrees. The UK offers a unique blend of tradition and innovation in education.',
      avgTuition: '£15,000 - £38,000/year',
      livingCost: '£12,000 - £15,000/year',
      intakes: ['September', 'January'],
      popularCourses: ['Law', 'Medicine', 'Business', 'Arts', 'Engineering'],
      requirements: {
        exams: ['IELTS/TOEFL', 'UKVI', 'GRE/GMAT for some'],
        documents: ['Transcripts', 'Personal Statement', 'LORs'],
        visa: 'Student Visa (Tier 4)'
      },
      scholarships: ['Chevening', 'Commonwealth', 'GREAT Scholarship'],
      workPermit: 'Graduate Route up to 2 years',
      ranking: '#2 Study Destination',
      studentsCount: '600K+ International Students',
      topUniversities: [
        { name: 'University of Oxford', ranking: '#1', location: 'Oxford' },
        { name: 'University of Cambridge', ranking: '#2', location: 'Cambridge' },
        { name: 'Imperial College', ranking: '#3', location: 'London' }
      ],
      benefits: ['Shorter courses', 'Rich history', 'Global recognition', 'Research excellence']
    },
    {
      id: 3,
      name: 'Canada',
      flag: '🇨🇦',
      code: 'CA',
      universities: '200+',
      image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'High-quality education, affordable tuition, and excellent post-study work opportunities. Canada is known for its welcoming environment and high quality of life.',
      avgTuition: 'CAD 20,000 - CAD 45,000/year',
      livingCost: 'CAD 10,000 - CAD 15,000/year',
      intakes: ['Fall (Sep)', 'Winter (Jan)', 'Summer (May)'],
      popularCourses: ['IT', 'Engineering', 'Business', 'Healthcare', 'Environmental Science'],
      requirements: {
        exams: ['IELTS/TOEFL', 'GRE/GMAT (some)'],
        documents: ['Transcripts', 'SOP', 'LORs', 'Portfolio'],
        visa: 'Study Permit'
      },
      scholarships: ['Vanier Canada', 'Ontario Graduate', 'University-specific'],
      workPermit: 'PGWP up to 3 years',
      ranking: '#3 Study Destination',
      studentsCount: '800K+ International Students',
      topUniversities: [
        { name: 'University of Toronto', ranking: '#1', location: 'Toronto' },
        { name: 'UBC', ranking: '#2', location: 'Vancouver' },
        { name: 'McGill University', ranking: '#3', location: 'Montreal' }
      ],
      benefits: ['Affordable education', 'Path to PR', 'Safe environment', 'Multicultural']
    },
    {
      id: 4,
      name: 'Australia',
      flag: '🇦🇺',
      code: 'AU',
      universities: '120+',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Sunny weather, friendly locals, and globally recognized qualifications. Australia offers a perfect balance of academic excellence and lifestyle.',
      avgTuition: 'AUD 20,000 - AUD 50,000/year',
      livingCost: 'AUD 18,000 - AUD 25,000/year',
      intakes: ['February', 'July', 'November'],
      popularCourses: ['Environmental Science', 'Business', 'Tourism', 'Engineering', 'Healthcare'],
      requirements: {
        exams: ['IELTS/TOEFL/PTE', 'GRE/GMAT (some)'],
        documents: ['Transcripts', 'SOP', 'LORs'],
        visa: 'Student Visa (subclass 500)'
      },
      scholarships: ['Australia Awards', 'Destination Australia', 'University-specific'],
      workPermit: 'Post-study work up to 4 years',
      ranking: '#4 Study Destination',
      studentsCount: '700K+ International Students',
      topUniversities: [
        { name: 'University of Melbourne', ranking: '#1', location: 'Melbourne' },
        { name: 'University of Sydney', ranking: '#2', location: 'Sydney' },
        { name: 'ANU', ranking: '#3', location: 'Canberra' }
      ],
      benefits: ['High quality of life', 'Work opportunities', 'Beautiful environment', 'Research focus']
    },
    {
      id: 5,
      name: 'Germany',
      flag: '🇩🇪',
      code: 'DE',
      universities: '100+',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Low or no tuition fees at public universities with strong engineering programs. Germany is Europe\'s economic powerhouse with excellent job prospects.',
      avgTuition: '€0 - €15,000/year',
      livingCost: '€10,000 - €12,000/year',
      intakes: ['October', 'April'],
      popularCourses: ['Engineering', 'Automotive', 'Data Science', 'Physics', 'Business'],
      requirements: {
        exams: ['IELTS/TOEFL/TestDaF', 'GRE (some)'],
        documents: ['Transcripts', 'APS Certificate', 'SOP'],
        visa: 'German Student Visa'
      },
      scholarships: ['DAAD', 'Deutschlandstipendium', 'Erasmus+'],
      workPermit: '18 months job seeker visa',
      ranking: '#5 Study Destination',
      studentsCount: '450K+ International Students',
      topUniversities: [
        { name: 'TU Munich', ranking: '#1', location: 'Munich' },
        { name: 'LMU Munich', ranking: '#2', location: 'Munich' },
        { name: 'Heidelberg University', ranking: '#3', location: 'Heidelberg' }
      ],
      benefits: ['Low tuition', 'Strong economy', 'Central Europe', 'Research opportunities']
    },
    {
      id: 6,
      name: 'France',
      flag: '🇫🇷',
      code: 'FR',
      universities: '80+',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      description: 'World-class business schools and affordable public universities. France offers a unique cultural experience and excellent education system.',
      avgTuition: '€3,000 - €20,000/year',
      livingCost: '€9,000 - €12,000/year',
      intakes: ['September', 'January'],
      popularCourses: ['Fashion', 'Business', 'Arts', 'Hospitality', 'Engineering'],
      requirements: {
        exams: ['IELTS/TOEFL', 'TCF/TEF for French programs'],
        documents: ['Transcripts', 'Motivation Letter', 'LORs'],
        visa: 'French Student Visa'
      },
      scholarships: ['Eiffel Scholarship', 'Campus France', 'University-specific'],
      workPermit: '2 years post-study work visa',
      ranking: '#6 Study Destination',
      studentsCount: '400K+ International Students',
      topUniversities: [
        { name: 'HEC Paris', ranking: '#1', location: 'Paris' },
        { name: 'Sorbonne University', ranking: '#2', location: 'Paris' },
        { name: 'Sciences Po', ranking: '#3', location: 'Paris' }
      ],
      benefits: ['Rich culture', 'Business schools', 'Art & design', 'Cuisine']
    }
  ];

  const categories = ['all', 'North America', 'Europe', 'Asia-Pacific'];
  
  const filteredCountries = countries.filter(country => {
    const matchesFilter = filter === 'all' || 
      (filter === 'North America' && ['USA', 'Canada'].includes(country.name)) ||
      (filter === 'Europe' && ['UK', 'Germany', 'France'].includes(country.name)) ||
      (filter === 'Asia-Pacific' && ['Australia'].includes(country.name));
    
    const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.popularCourses.some(course => course.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-32 pb-20 px-4 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 animate-slideInLeft">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
            <Globe className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mr-2" />
            <span className="text-indigo-700 dark:text-indigo-300 font-semibold text-sm">Study Around the World</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Top Study <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Destinations</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Explore the world's most prestigious education hubs and find your perfect study destination
          </p>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 animate-slideInLeft animation-delay-200">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <Globe className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">20+</div>
            <div className="text-slate-600 dark:text-slate-400">Countries</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <GraduationCap className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">1000+</div>
            <div className="text-slate-600 dark:text-slate-400">Universities</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <Users className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">5M+</div>
            <div className="text-slate-600 dark:text-slate-400">Students</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <Award className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">Top 100</div>
            <div className="text-slate-600 dark:text-slate-400">Rankings</div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 animate-slideInLeft animation-delay-400">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search destinations or courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    filter === cat
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCountries.map((country, idx) => (
            <div
              key={country.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-slate-200 dark:border-slate-700 animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.1}s` }}
              onClick={() => setSelectedCountry(country)}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={country.image} 
                  alt={country.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full px-3 py-1 text-sm font-semibold text-slate-800 dark:text-white">
                  {country.universities}
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-4xl mb-1">{country.flag}</div>
                  <h3 className="text-2xl font-bold">{country.name}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{country.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-slate-600 dark:text-slate-400">{country.avgTuition}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-slate-600 dark:text-slate-400">{country.workPermit}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {country.popularCourses.slice(0, 3).map((course, idx) => (
                    <span key={idx} className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs rounded-full">
                      {course}
                    </span>
                  ))}
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 group">
                  Explore Details
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Study Abroad Section */}
        <div className="mb-16 animate-slideInLeft animation-delay-600">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">
            Why <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Study Abroad?</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Globe, title: 'Global Exposure', desc: 'Experience diverse cultures and build international networks' },
              { icon: Award, title: 'Quality Education', desc: 'Access world-class universities and cutting-edge research' },
              { icon: TrendingUp, title: 'Career Growth', desc: 'Better job opportunities and higher earning potential' },
              { icon: Heart, title: 'Personal Growth', desc: 'Develop independence, confidence, and life skills' }
            ].map((item, idx) => (
              <div key={idx} className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:scale-110">
                  <item.icon className="h-8 w-8 text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl animate-slideInLeft animation-delay-800">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Choose Your Destination?</h3>
          <p className="text-indigo-100 mb-6">Get personalized guidance to find the perfect country for your studies</p>
          <Link to="/contact">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              Book Free Consultation
            </button>
          </Link>
        </div>
      </div>

      {/* Country Detail Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setSelectedCountry(null)}>
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-64">
              <img src={selectedCountry.image} alt={selectedCountry.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <button 
                onClick={() => setSelectedCountry(null)}
                className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 rounded-full p-2 hover:bg-white dark:hover:bg-slate-700 transition shadow-lg"
              >
                <X className="h-5 w-5 text-slate-800 dark:text-white" />
              </button>
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-5xl mb-2">{selectedCountry.flag}</div>
                <h2 className="text-3xl font-bold">{selectedCountry.name}</h2>
                <p className="text-indigo-200">{selectedCountry.ranking}</p>
              </div>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 text-center">
                  <GraduationCap className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{selectedCountry.universities}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Universities</div>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 text-center">
                  <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{selectedCountry.studentsCount}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">International Students</div>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 text-center">
                  <Award className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mx-auto mb-2" />
                  <div className="text-xl font-bold text-slate-900 dark:text-white">{selectedCountry.workPermit}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Work Permit</div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Overview</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedCountry.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    Costs
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                      <span className="text-slate-600 dark:text-slate-400">Average Tuition</span>
                      <span className="font-semibold text-slate-800 dark:text-white">{selectedCountry.avgTuition}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                      <span className="text-slate-600 dark:text-slate-400">Living Cost</span>
                      <span className="font-semibold text-slate-800 dark:text-white">{selectedCountry.livingCost}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    Intakes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCountry.intakes.map((intake, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm">
                        {intake}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Popular Courses</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCountry.popularCourses.map((course, idx) => (
                    <span key={idx} className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Requirements</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Exams Required</div>
                      <div className="flex flex-wrap gap-1">
                        {selectedCountry.requirements.exams.map((exam, idx) => (
                          <span key={idx} className="text-sm text-slate-600 dark:text-slate-400">• {exam}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Documents</div>
                      <div className="flex flex-wrap gap-1">
                        {selectedCountry.requirements.documents.map((doc, idx) => (
                          <span key={idx} className="text-sm text-slate-600 dark:text-slate-400">• {doc}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Visa Type</div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">{selectedCountry.requirements.visa}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Scholarships</h3>
                  <ul className="space-y-1">
                    {selectedCountry.scholarships.map((scholarship, idx) => (
                      <li key={idx} className="text-slate-600 dark:text-slate-400">• {scholarship}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Top Universities</h3>
                <div className="space-y-3">
                  {selectedCountry.topUniversities.map((uni, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-white">{uni.name}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{uni.location}</div>
                      </div>
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{uni.ranking}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Benefits</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedCountry.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/contact">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                  Apply to Study in {selectedCountry.name}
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

export default Destinations;