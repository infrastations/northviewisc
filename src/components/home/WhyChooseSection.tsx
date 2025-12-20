import { Check, BookOpen, Users, Shield, Laptop, Award, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  "বিষয়ভিত্তিক সম্মানসহ স্নাতকোত্তর ডিগ্রীধারী শিক্ষক/শিক্ষিকা কর্তৃক পাঠদান।",
  "সম্পূর্ণ নিরপেক্ষ নিয়োগপরীক্ষার মাধ্যমে যোগ্যতার ভিত্তিতে শিক্ষক/শিক্ষিকা নিয়োগ দান।",
  "গণিত ও ইংরেজি বিষয়ে সাধারণ ক্লাস ছাড়াও অতিরিক্ত ক্লাস এর ব্যবস্থা।",
  "নিয়মিত শ্রেণিকক্ষে পাঠ্যবিষয় বুঝিয়ে দিয়ে পড়া দেয়া এবং পরের দিন পড়া আদায় করা।",
  "দৈনিকপাঠ না শিখলে সংশোধনী ক্লাসের মাধ্যমে পড়া শেখানোর ব্যবস্থা।",
  "সকল শাখায় ছাত্র-ছাত্রীর সংখ্যা ৩০-৩৫ জনের মধ্যে সীমিত।",
  "জুনিয়রওয়ান ও প্রথম শ্রেণিতে সার্বক্ষণিক দু'জন শিক্ষকের ব্যবস্থা।",
  "নিয়মিত ডায়েরি সংরক্ষণ এবং দৈনিক পাঠ মূল্যায়নের ভিত্তিতে ডায়েরি মার্কস এর ব্যবস্থা।",
  "কম্পিউটার শিক্ষার সুব্যবস্থা।",
  "আরবি ও ধর্মীয় নিয়ম-নীতির ব্যবহারিক শিক্ষার ব্যবস্থা।",
  "চিত্রাঙ্কনের বিশেষ ব্যবস্থা।",
  "শিক্ষার্থীদেরকে শৃঙ্খলাবদ্ধ ও স্বনির্ভর করে গড়ে তোলার ব্যবস্থা।",
  "আধুনিক স্বাস্থ্যসম্মত শ্রেণিকক্ষ।",
  "সু-সজ্জিত বিজ্ঞানাগার ও কম্পিউটার ল্যাব।",
  "ছাত্র-ছাত্রী ভর্তির ক্ষেত্রে যোগ্যতা ও মেধার প্রাধান্য দেয়া।",
  "ছাত্র-ছাত্রীর শ্রেণি অনুসারে উপযুক্ত বয়সের প্রতি সর্বাধিক গুরুত্বারোপ।",
  "ছাত্র-ছাত্রীদের লেখাপড়া সম্পর্কিত যেকোন ধরনের সমস্যা ও পরামর্শ সরাসরি ব্যক্তিগতভাবে কর্তৃপক্ষের কাছে উপস্থাপন করার সুযোগ।",
  "যেকোন ধরনের শারীরিক ও মানসিক শাস্তি প্রদান সম্পূর্ণভাবে নিষিদ্ধ।",
  "অনুত্তীর্ণ শিক্ষার্থীদের আগের ক্লাসে রেখে যথাযথ যত্নের ব্যবস্থা।",
  "সুনিয়ন্ত্রিত শৃংখলাপদ্ধতি ও কঠোর নিরাপত্তাব্যবস্থা।",
];

const highlights = [
  { icon: BookOpen, title: "English Version", description: "Complete English medium education" },
  { icon: Users, title: "Pre Play to Class Ten", description: "Full academic journey" },
  { icon: Laptop, title: "Multimedia Classroom", description: "Modern learning experience" },
  { icon: Shield, title: "Air Conditioned Campus", description: "Comfortable learning environment" },
];

const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
            Why Should You Choose Northview?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-bengali">
            Northview International School & College - এর নিজস্ব কতকগুলো ব্যতিক্রমধর্মী বৈশিষ্ট্য রয়েছে যে বৈশিষ্ট্যগুলোর কারনেই মূলত এই স্কুলে আগত ছাত্র-ছাত্রীরা ধাপে ধাপে নিজেদের উন্নয়ন ঘটাতে পারে...
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <Card 
              key={index} 
              className="bg-card border-none shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 group-hover:bg-primary flex items-center justify-center transition-colors">
                  <highlight.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features List */}
        <div className="bg-card rounded-2xl shadow-card p-8 md:p-12">
          <h3 className="text-2xl font-display font-bold text-primary mb-8 text-center font-bengali">
            নিম্নে বৈশিষ্ট্যসমূহ উল্লেখ করা হল:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-forest/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-forest" />
                </div>
                <span className="text-foreground font-bengali text-sm leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
