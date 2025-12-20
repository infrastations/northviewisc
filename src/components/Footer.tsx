import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Clock, ExternalLink } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const quickLinks = [
    { title: "Home", path: "/" },
    { title: "About Us", path: "/about-us/school-speech" },
    { title: "Teachers", path: "/teachers" },
    { title: "Gallery", path: "/gallery" },
    { title: "Apply Now", path: "/apply" },
    { title: "Contact", path: "/contact" },
  ];

  const aboutLinks = [
    { title: "Chairman's Message", path: "/about-us/chairman-message" },
    { title: "Principal's Message", path: "/about-us/principal-message" },
    { title: "Awards & Achievement", path: "/about-us/awards" },
    { title: "Why Study Here", path: "/about-us/why-study" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About School */}
          <div className="space-y-4">
            <img src={logo} alt="Northview" className="h-16 brightness-0 invert" />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Northview International School & College is committed to providing quality education 
              with a focus on academic excellence, moral values, and holistic development.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-secondary" />
              <span>Established: 2019</span>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/Northvcsc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="http://www.northviewcs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4 text-secondary">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm inline-block"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us Links */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4 text-secondary">About Us</h3>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm inline-block"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4 text-secondary">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">
                  Bottola, Khilkhet, Dhaka-1229, Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+8801758158170" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  +8801758-158170
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:northviewisc2019@gmail.com" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  northviewisc2019@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-primary-foreground/20 text-sm text-primary-foreground/70">
              <p>EMIS CODE: 310079025</p>
              <p>SCHOOL CODE: 421106</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-primary-foreground/70">
          <p>© {new Date().getFullYear()} Northview International School & College. All rights reserved.</p>
          <p>Pre Play to Class Ten | English Version</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
