import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WelcomeSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">স্বাগতম</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
              Welcome to Our School
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>

          {/* Welcome Content */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card relative overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/20 to-transparent rounded-bl-full"></div>
            
            <div className="relative z-10">
              <p className="text-xl md:text-2xl font-bengali text-foreground/90 leading-relaxed mb-4">
                আস্সালামু আলাইকুম ওয়ারাহমাতুল্লাহ
              </p>
              <p className="text-lg md:text-xl font-bengali text-foreground/80 leading-relaxed mb-6">
                Northview International School & College​​ - এর পক্ষ থেকে জানাই স্বাগতম ও শুভেচ্ছা। পৃথিবীর সাথে তাল মিলিয়ে দেশ যখন এগিয়ে যাচ্ছে আমরা কেন তাহলে অন্যদের চেয়ে পিছিয়ে থাকবো? আপনারা জেনে আনন্দিত হবেন যে, বাংলা একাডেমী কর্তৃক নির্ধারিত শুদ্ধ উচ্চারণের অঙ্গীকার নিয়ে আমরা সৃজনশীল শিক্ষা দানের উদ্দেশ্যে যুগোপযোগী ও আধুনিক স্কুল প্রতিষ্ঠার লক্ষ্যে একটি যুগান্তকারী উদ্যোগ গ্রহণ করেছি।
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
                <p className="text-muted-foreground text-sm italic">
                  সম্পূর্ণ বার্তা পড়তে ক্লিক করুন...
                </p>
                <Link to="/welcome-message">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group">
                    Read Full Message
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
