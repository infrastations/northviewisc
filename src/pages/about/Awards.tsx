import AboutPageLayout from "@/components/AboutPageLayout";
import { Trophy, Medal, Star, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const achievements = [
  {
    icon: Trophy,
    title: "একাডেমিক সাফল্য",
    description: "বোর্ড পরীক্ষা এবং অভ্যন্তরীণ পরীক্ষাগুলোতে শিক্ষার্থীদের চমৎকার ফলাফল।",
  },
  {
    icon: Star,
    title: "সাংস্কৃতিক কর্মকাণ্ড",
    description: "চিত্রাঙ্কন, সাহিত্য চর্চা এবং বার্ষিক সাংস্কৃতিক প্রতিযোগিতায় কৃতিত্ব।",
  },
  {
    icon: Medal,
    title: "খেলাধুলা",
    description: "আন্তঃস্কুল ক্রীড়া প্রতিযোগিতায় উল্লেখযোগ্য সাফল্য অর্জন।",
  },
  {
    icon: Award,
    title: "শৃঙ্খলা পুরস্কার",
    description: "শিক্ষার্থীদের চারিত্রিক ও সামাজিক মূল্যবোধের জন্য বিশেষ স্বীকৃতি।",
  },
];

const Awards = () => {
  return (
    <AboutPageLayout title="School Award & Achievement" bengaliTitle="স্কুলের পুরস্কার ও অর্জন">
      <div className="prose prose-lg max-w-none mb-8">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ তার সংক্ষিপ্ত যাত্রায় বিভিন্ন ক্ষেত্রে সাফল্যের স্বাক্ষর রেখেছে:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <Card key={index} className="border-none shadow-soft hover:shadow-card transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                  <achievement.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2 font-bengali">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground font-bengali">{achievement.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AboutPageLayout>
  );
};

export default Awards;
