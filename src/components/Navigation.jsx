import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaGlobeAfrica,
  FaUserGraduate,
  FaChevronDown,
  FaSearch,
} from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";
import {
  X,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  XCircle,
  MessageCircle,
  Send,
} from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Search data
  const searchData = [
    {
      name: "Home",
      path: "/",
      category: "Page",
      keywords: ["home", "main", "start"],
    },
    {
      name: "Services",
      path: "/services",
      category: "Page",
      keywords: ["services", "help", "support"],
    },
    {
      name: "University Selection",
      path: "/services#selection",
      category: "Service",
      keywords: ["university", "college", "selection", "choose"],
    },
    {
      name: "Application Support",
      path: "/services#application",
      category: "Service",
      keywords: ["application", "apply", "admission"],
    },
    {
      name: "Visa Guidance",
      path: "/services#visa",
      category: "Service",
      keywords: ["visa", "immigration", "student visa"],
    },
    {
      name: "Scholarship Help",
      path: "/services#scholarship",
      category: "Service",
      keywords: ["scholarship", "financial aid", "funding"],
    },
    {
      name: "Destinations",
      path: "/destinations",
      category: "Page",
      keywords: ["destinations", "countries", "study abroad"],
    },
    {
      name: "USA",
      path: "/destinations#usa",
      category: "Destination",
      keywords: ["usa", "america", "united states"],
    },
    {
      name: "UK",
      path: "/destinations#uk",
      category: "Destination",
      keywords: ["uk", "united kingdom", "england"],
    },
    {
      name: "Canada",
      path: "/destinations#canada",
      category: "Destination",
      keywords: ["canada", "canadian"],
    },
    {
      name: "Australia",
      path: "/destinations#australia",
      category: "Destination",
      keywords: ["australia", "aussie"],
    },
    {
      name: "Germany",
      path: "/destinations#germany",
      category: "Destination",
      keywords: ["germany", "german"],
    },
    {
      name: "Testimonials",
      path: "/testimonials",
      category: "Page",
      keywords: ["testimonials", "reviews", "stories"],
    },
    {
      name: "Contact",
      path: "/contact",
      category: "Page",
      keywords: ["contact", "reach", "support"],
    },
    {
      name: "Get Started",
      path: "/get-started",
      category: "Action",
      keywords: ["start", "begin", "apply"],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScrollProgress = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((winScroll / height) * 100);
    };
    
    window.addEventListener("scroll", handleScrollProgress);
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = searchData.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.keywords.some((keyword) => keyword.toLowerCase().includes(query)),
    );
    setSearchResults(results.slice(0, 8));
  }, [searchQuery]);

  const handleSearch = (path) => {
    navigate(path);
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && searchResults.length > 0) {
      handleSearch(searchResults[0].path);
    }
  };

  const isActive = (path) => {
    if (path.includes("#")) {
      return location.pathname === path.split("#")[0];
    }
    return location.pathname === path;
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services", dropdown: true },
    { name: "Destinations", path: "/destinations" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceDropdown = [
    {
      name: "University Selection",
      path: "/services#selection",
      desc: "Find your perfect match",
    },
    {
      name: "Application Support",
      path: "/services#application",
      desc: "End-to-end assistance",
    },
    { name: "Visa Guidance", path: "/services#visa", desc: "Expert visa help" },
    {
      name: "Scholarship Help",
      path: "/services#scholarship",
      desc: "Get financial aid",
    },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg py-2" 
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="group relative">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <FaGlobeAfrica className="h-8 w-8 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
                <div className="relative">
                  <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                    GlobalStudy
                  </span>
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></div>
                </div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  {item.dropdown ? (
                    <div
                      onMouseEnter={() => setIsDropdownOpen(true)}
                      onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                      <Link
                        to={item.path}
                        className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-all duration-300 ${
                          isActive(item.path)
                            ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                            : `${scrolled ? "text-slate-700 dark:text-slate-200" : "text-slate-800 dark:text-slate-100"} hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10`
                        }`}
                      >
                        <span className="font-medium">{item.name}</span>
                        <FaChevronDown
                          className={`h-3 w-3 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                        />
                      </Link>

                      {/* Dropdown */}
                      {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                          <div className="p-2">
                            {serviceDropdown.map((service, idx) => (
                              <Link
                                key={idx}
                                to={service.path}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-200 group/item"
                              >
                                <div>
                                  <div className="font-medium text-slate-800 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400">
                                    {service.name}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400">
                                    {service.desc}
                                  </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-all duration-300 relative ${
                        isActive(item.path)
                          ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                          : `${scrolled ? "text-slate-700 dark:text-slate-200" : "text-slate-800 dark:text-slate-100"} hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10`
                      }`}
                    >
                      <span className="font-medium">{item.name}</span>
                      {isActive(item.path) && (
                        <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Right Section */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    scrolled 
                      ? "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" 
                      : "text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400"
                  } hover:bg-indigo-50 dark:hover:bg-indigo-500/10`}
                >
                  <Search className="h-5 w-5" />
                </button>

                {/* Search Modal */}
                {isSearchOpen && (
                  <div className="absolute top-full right-0 mt-2 w-96 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-slideDown">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                      <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                        <input
                          type="text"
                          placeholder="Search for universities, services, destinations..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyPress={handleKeyPress}
                          className="w-full pl-10 pr-10 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-400"
                          autoFocus
                        />
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="max-h-96 overflow-y-auto">
                      {searchQuery && (
                        <div className="p-2">
                          {searchResults.length > 0 ? (
                            <>
                              <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Results ({searchResults.length})
                              </div>
                              {searchResults.map((result, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleSearch(result.path)}
                                  className="w-full text-left px-3 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-all duration-200 group"
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <div className="font-medium text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                        {result.name}
                                      </div>
                                      <div className="text-xs text-slate-500 dark:text-slate-400">
                                        {result.category}
                                      </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                  </div>
                                </button>
                              ))}
                            </>
                          ) : (
                            <div className="text-center py-8">
                              <Search className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                              <p className="text-slate-500 dark:text-slate-400">
                                No results found for "{searchQuery}"
                              </p>
                              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                                Try searching for universities, services, or destinations
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {!searchQuery && (
                        <div className="p-4">
                          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                            Popular Searches
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {["USA", "UK", "Canada", "Scholarship", "Visa", "MBA"].map((term, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSearchQuery(term)}
                                className="px-3 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full text-sm transition-all duration-200"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Notifications */}
              <button className={`relative p-2 rounded-lg transition-all duration-300 ${
                scrolled 
                  ? "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" 
                  : "text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400"
              } hover:bg-indigo-50 dark:hover:bg-indigo-500/10`}>
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
              </button>

              {/* Chat Toggle */}
              <button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`relative p-2 rounded-lg transition-all duration-300 ${
                  isChatOpen 
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10" 
                    : scrolled 
                      ? "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" 
                      : "text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400"
                } hover:bg-indigo-50 dark:hover:bg-indigo-500/10`}
              >
                <MessageCircle className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  scrolled 
                    ? "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" 
                    : "text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400"
                } hover:bg-indigo-50 dark:hover:bg-indigo-500/10`}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>

              {/* CTA Button */}
              <Link to="/get-started">
                <button className="relative overflow-hidden group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </Link>

              {/* Avatar */}
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 shadow-md">
                <FaUserGraduate className="h-5 w-5 text-white" />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 ${
                scrolled 
                  ? "text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800" 
                  : "text-slate-800 dark:text-slate-100 hover:bg-white/10"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className={`transition-all duration-300 ${isMenuOpen ? "rotate-90" : ""}`}>
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <TiThMenu className="h-6 w-6" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 transition-all duration-300"
          style={{
            width: `${scrollProgress}%`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed md:hidden inset-x-0 top-20 bg-white dark:bg-slate-900 shadow-xl transform transition-all duration-500 z-40 ${
          isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {/* Mobile Search */}
          <div className="mb-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && searchResults.length > 0) {
                    handleSearch(searchResults[0].path);
                    setIsMenuOpen(false);
                  }
                }}
                className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <XCircle className="h-4 w-4" />
                </button>
              )}
            </div>
            
            {/* Mobile Search Results */}
            {searchQuery && searchResults.length > 0 && (
              <div className="mt-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-h-64 overflow-y-auto">
                {searchResults.map((result, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      handleSearch(result.path);
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all"
                  >
                    <div className="font-medium text-slate-800 dark:text-slate-100">
                      {result.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {result.category}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Nav Items */}
          {navItems.map((item) => (
            <div key={item.name}>
              {item.dropdown ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {item.name}
                    </span>
                    <FaChevronDown className="h-4 w-4 text-slate-500" />
                  </div>
                  <div className="pl-4 space-y-2">
                    {serviceDropdown.map((service, idx) => (
                      <Link
                        key={idx}
                        to={service.path}
                        className="block p-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <div className="font-medium text-slate-700 dark:text-slate-300">
                          {service.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {service.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                    isActive(item.path)
                      ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                      : "text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="font-medium">{item.name}</span>
                  {isActive(item.path) && <ChevronRight className="h-4 w-4" />}
                </Link>
              )}
            </div>
          ))}

          {/* Mobile Actions */}
          <div className="pt-4 space-y-3 border-t border-slate-200 dark:border-slate-700">
            <Link to="/get-started" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                Get Started
              </button>
            </Link>

            <div className="grid grid-cols-4 gap-2">
              <button className="flex flex-col items-center gap-1 p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300 text-slate-600 dark:text-slate-400">
                <Search className="h-5 w-5" />
                <span className="text-xs">Search</span>
              </button>
              <button className="flex flex-col items-center gap-1 p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300 text-slate-600 dark:text-slate-400">
                <Bell className="h-5 w-5" />
                <span className="text-xs">Alerts</span>
              </button>
              <button
                onClick={() => {
                  setIsChatOpen(!isChatOpen);
                  setIsMenuOpen(false);
                }}
                className={`flex flex-col items-center gap-1 p-2 border rounded-lg transition-all duration-300 ${
                  isChatOpen 
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" 
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                <span className="text-xs">Chat</span>
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="flex flex-col items-center gap-1 p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300 text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                <span className="text-xs">{isDarkMode ? "Light" : "Dark"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Bubble */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-xl hover:scale-110 transition-all duration-300 z-50 group"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute top-1 right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></span>
        </button>
      )}

      {/* Chat Window */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 w-80 md:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 animate-slideUp z-50">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">Live Support</h4>
                <div className="flex items-center gap-1.5 text-xs text-indigo-100">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  Active Now
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="hover:bg-white/10 p-1 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="h-80 p-4 overflow-y-auto bg-slate-50 dark:bg-slate-900/50 space-y-4">
            <div className="flex flex-col gap-1">
              <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-slate-700 dark:text-slate-300 max-w-[85%]">
                Hi! 👋 Looking for study abroad guidance? Our experts are here to help you right now.
              </div>
              <span className="text-[10px] text-slate-400 ml-1">Today</span>
            </div>

            <div className="flex flex-col gap-1 items-end">
              <div className="bg-indigo-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm text-sm max-w-[85%]">
                Hello! I want to know about scholarship options.
              </div>
              <span className="text-[10px] text-slate-400 mr-1">Just now</span>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask a question..."
                className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 dark:text-white rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-600 transition-all"
              />
              <button className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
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

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navigation;