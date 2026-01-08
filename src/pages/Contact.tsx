import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Phone, Mail, MapPin, Clock, Facebook, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      <div className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We'd love to hear from you. Feel free to reach out with any questions or inquiries.
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-card border-none shadow-card">
                <CardContent className="p-6">
                  <h2 className="text-xl font-display font-semibold text-foreground mb-6">Contact Information</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Address</h3>
                        <p className="text-muted-foreground">Bottola, Khilkhet, Dhaka-1229, Bangladesh</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Phone</h3>
                        <a href="tel:+8801758158170" className="text-muted-foreground hover:text-primary transition-colors">
                          +8801758-158170
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Email</h3>
                        <a href="mailto:northviewisc2019@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                          northviewisc2019@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Office Hours</h3>
                        <p className="text-muted-foreground">Saturday - Thursday: 8:00 AM - 4:00 PM</p>
                        <p className="text-muted-foreground">Friday: Closed</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-3">Follow Us</h3>
                    <div className="flex gap-3">
                      <a
                        href="https://www.facebook.com/Northvcsc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>
                      <a
                        href="http://www.northviewcs.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
                    <p><strong>EMIS CODE:</strong> 310079025</p>
                    <p><strong>SCHOOL CODE:</strong> 421106</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-card border-none shadow-card">
                <CardContent className="p-6">
                  <h2 className="text-xl font-display font-semibold text-foreground mb-6">Send us a Message</h2>
                  
                  <form className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                        <Input placeholder="Your name" className="bg-background" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                        <Input type="email" placeholder="your@email.com" className="bg-background" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                      <Input type="tel" placeholder="+880 1XXX-XXXXXX" className="bg-background" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                      <Input placeholder="How can we help you?" className="bg-background" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                      <Textarea 
                        placeholder="Write your message here..." 
                        className="bg-background min-h-[120px]" 
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-gold-dark">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12">
            <Card className="bg-card border-none shadow-card overflow-hidden">
              <div className="aspect-[16/6] w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.8!2d90.4217!3d23.8293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ5JzQ1LjUiTiA5MMKwMjUnMTguMSJF!5e0!3m2!1sen!2sbd!4v1600000000000!5m2!1sen!2sbd"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="School Location"
                ></iframe>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
