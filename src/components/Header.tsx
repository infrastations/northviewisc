import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/assets/logo.png";
import { facilitiesLinks } from "@/data/facilitiesData";
import { digitalContentLinks } from "@/data/curriculumData";

const aboutUsLinks = [
  { title: "Your School Speech", path: "/about-us/school-speech" },
  { title: "Message Of Chairman", path: "/about-us/chairman-message" },
  { title: "Message Of Vice Chairman", path: "/about-us/vice-chairman-message" },
  { title: "Message Of Directors", path: "/about-us/directors-message" },
  { title: "Message Of Principal", path: "/about-us/principal-message" },
  { title: "Message Of Vice Principal", path: "/about-us/vice-principal-message" },
  { title: "School Award & Achievement", path: "/about-us/awards" },
  { title: "Why Study Your School", path: "/about-us/why-study" },
];

const resultLinks = [
  { title: "Board Result", path: "http://www.educationboardresults.gov.bd/", external: true },
  { title: "Academic Result", path: "/results/academic" },
  { title: "Result Statistics", path: "/results/statistics" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isActivePrefix = (prefix: string) => location.pathname.startsWith(prefix);

  return (
    <>
      {/* School Code Bar */}
      <div className="bg-secondary text-secondary-foreground py-1.5 text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-center items-center">
          <span className="font-semibold">
            SCHOOL CODE: 421106 <span className="mx-2">•</span> EMIS: 310079025
          </span>
        </div>
      </div>

      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +8801758-158170
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              northviewisc2019@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Bottola, Khilkhet, Dhaka-1229
            </span>
            <a
              href="https://www.facebook.com/Northvcsc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-card/95 backdrop-blur-md shadow-card" : "bg-card"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Northview International School & College" className="h-14 md:h-16" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isActive("/")
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                Home
              </Link>

              {/* About Us Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActivePrefix("/about-us")
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}>
                    About Us
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 bg-card border-border">
                  {aboutUsLinks.map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link
                        to={link.path}
                        className={`w-full cursor-pointer ${
                          isActive(link.path) ? "text-primary bg-primary/10" : ""
                        }`}
                      >
                        {link.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Digital Content Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActivePrefix("/digital-content")
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}>
                    Digital Content
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 bg-card border-border">
                  {digitalContentLinks.map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link
                        to={link.path}
                        className={`w-full cursor-pointer ${
                          isActive(link.path) ? "text-primary bg-primary/10" : ""
                        }`}
                      >
                        {link.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Facilities Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActivePrefix("/facilities")
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}>
                    Facilities
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 bg-card border-border max-h-80 overflow-y-auto">
                  {facilitiesLinks.map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link
                        to={link.path}
                        className={`w-full cursor-pointer ${
                          isActive(link.path) ? "text-primary bg-primary/10" : ""
                        }`}
                      >
                        {link.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                to="/teachers"
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isActive("/teachers")
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                Teachers
              </Link>

              <Link
                to="/gallery"
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isActive("/gallery")
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                Gallery
              </Link>

              {/* Result Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActivePrefix("/results")
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}>
                    Result
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 bg-card border-border">
                  {resultLinks.map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      {link.external ? (
                        <a href={link.path} target="_blank" rel="noopener noreferrer" className="w-full cursor-pointer">
                          {link.title}
                        </a>
                      ) : (
                        <Link to={link.path} className={`w-full cursor-pointer ${isActive(link.path) ? "text-primary bg-primary/10" : ""}`}>
                          {link.title}
                        </Link>
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                to="/contact"
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isActive("/contact")
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Apply Now Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/apply">
                <Button className="bg-secondary text-secondary-foreground hover:bg-gold-dark font-semibold px-6 shadow-gold">
                  Apply Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-fade-in max-h-[80vh] overflow-y-auto">
            <nav className="container mx-auto px-4 py-4 space-y-2">
              <Link
                to="/"
                className="block px-4 py-3 rounded-lg font-medium text-foreground hover:bg-primary/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>

              <div className="px-4 py-2">
                <span className="text-sm font-semibold text-muted-foreground">About Us</span>
                <div className="mt-2 space-y-1 pl-2">
                  {aboutUsLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-primary/5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2">
                <span className="text-sm font-semibold text-muted-foreground">Digital Content</span>
                <div className="mt-2 space-y-1 pl-2">
                  {digitalContentLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-primary/5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2">
                <span className="text-sm font-semibold text-muted-foreground">Facilities</span>
                <div className="mt-2 space-y-1 pl-2">
                  {facilitiesLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-primary/5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/teachers"
                className="block px-4 py-3 rounded-lg font-medium text-foreground hover:bg-primary/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Teachers
              </Link>

              <Link
                to="/gallery"
                className="block px-4 py-3 rounded-lg font-medium text-foreground hover:bg-primary/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Gallery
              </Link>

              <div className="px-4 py-2">
                <span className="text-sm font-semibold text-muted-foreground">Result</span>
                <div className="mt-2 space-y-1 pl-2">
                  {resultLinks.map((link) => (
                    link.external ? (
                      <a
                        key={link.path}
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-primary/5"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.title}
                      </a>
                    ) : (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-primary/5"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.title}
                      </Link>
                    )
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className="block px-4 py-3 rounded-lg font-medium text-foreground hover:bg-primary/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>

              <Link
                to="/apply"
                className="block mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-gold-dark font-semibold">
                  Apply Now
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
