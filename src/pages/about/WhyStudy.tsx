import AboutPageLayout from "@/components/AboutPageLayout";
import { Check, GraduationCap, Users, Heart, Laptop } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    icon: GraduationCap,
    title: "দক্ষ শিক্ষক",
    description: "বিষয়ভিত্তিক স্নাতক ও স্নাতকোত্তর ডিগ্রীধারী এবং নিরপেক্ষ নিয়োগ পরীক্ষার মাধ্যমে যোগ্য শিক্ষক।",
  },
  {
    icon: Users,
    title: "ব্যক্তিগত যত্ন",
    description: "প্রতিটি সেকশনে সীমিত ছাত্র-ছাত্রী (৩০-৩৫ জন) এবং জুনিয়র ক্লাসে সার্বক্ষণিক দুজন শিক্ষক।",
  },
  {
    icon: Laptop,
    title: "বিশেষ পাঠদান",
    description: "ইংরেজি ও গণিত বিষয়ে অতিরিক্ত ক্লাস এবং পড়া না শিখলে 'সংশোধনী ক্লাসের' ব্যবস্থা।",
  },
  {
    icon: Heart,
    title: "শাস্তিমুক্ত পরিবেশ",
    description: "যেকোনো ধরনের শারীরিক ও মানসিক শাস্তি প্রদান সম্পূর্ণ নিষিদ্ধ।",
  },
];

const additionalFeatures = [
  "আধুনিক স্বাস্থ্যসম্মত শ্রেণিকক্ষ",
  "সু-সজ্জিত বিজ্ঞানাগার ও কম্পিউটার ল্যাব",
  "ছাত্র-ছাত্রী ভর্তির ক্ষেত্রে যোগ্যতা ও মেধার প্রাধান্য",
  "নিয়মিত ডায়েরি সংরক্ষণ ও মূল্যায়ন",
  "কম্পিউটার ও আরবি শিক্ষার সুব্যবস্থা",
  "সুনিয়ন্ত্রিত শৃংখলাপদ্ধতি ও কঠোর নিরাপত্তাব্যবস্থা",
];

const WhyStudy = () => {
  return (
    <AboutPageLayout title="Why Study at Northview?" bengaliTitle="কেন আমাদের স্কুলে পড়বেন?">
      <div className="prose prose-lg max-w-none mb-8">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ-এর বিশেষ কিছু বৈশিষ্ট্য হলো:
        </p>
      </div>

      {/* Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {highlights.map((highlight, index) => (
          <Card key={index} className="border-none shadow-soft hover:shadow-card transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <highlight.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2 font-bengali">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-bengali">{highlight.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Features */}
      <div className="bg-muted/50 rounded-xl p-6">
        <h4 className="font-display font-semibold text-lg text-foreground mb-4">আরও সুবিধাসমূহ:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {additionalFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-forest/20 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-forest" />
              </div>
              <span className="text-foreground/90 font-bengali text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </AboutPageLayout>
  );
};

export default WhyStudy;
