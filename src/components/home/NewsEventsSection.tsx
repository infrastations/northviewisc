import { Link } from "react-router-dom";
import { Bell, Calendar, Newspaper, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const notices = [
  {
    id: 1,
    title: "গুরুত্বপূর্ণ: অভিভাবক-শিক্ষক সভার সময়সূচী",
    description: "শিক্ষার্থীদের একাডেমিক অগ্রগতি নিয়ে আলোচনার জন্য সকল অভিভাবকদের নির্ধারিত সভায় উপস্থিত থাকার অনুরোধ করা হচ্ছে।",
    date: "২০ ডিসেম্বর, ২০২৫",
  },
  {
    id: 2,
    title: "শীতকালীন ছুটির ঘোষণা",
    description: "২৫ ডিসেম্বর থেকে ৫ জানুয়ারি পর্যন্ত শীতকালীন ছুটির জন্য স্কুল বন্ধ থাকবে।",
    date: "১৫ ডিসেম্বর, ২০২৫",
  },
  {
    id: 3,
    title: "বার্ষিক ক্রীড়া দিবসের নিবন্ধন শুরু",
    description: "বিভিন্ন ক্রীড়া প্রতিযোগিতায় আপনার সন্তানদের নিবন্ধন করুন। শেষ তারিখ: ২৮ ডিসেম্বর।",
    date: "১০ ডিসেম্বর, ২০২৫",
  },
  {
    id: 4,
    title: "অর্ধ-বার্ষিক পরীক্ষার সময়সূচী",
    description: "অর্ধ-বার্ষিক পরীক্ষা ২৫ নভেম্বর থেকে শুরু হবে। বিস্তারিত রুটিন সংযুক্ত করা হয়েছে।",
    date: "১০ নভেম্বর, ২০২৫",
  },
  {
    id: 5,
    title: "লাইব্রেরি বই ফেরত দেওয়ার নোটিশ",
    description: "শিক্ষার্থীদের সেমিস্টার বিরতি শুরুর আগে সকল ধার করা লাইব্রেরি বই ফেরত দেওয়ার অনুরোধ করা হচ্ছে।",
    date: "২৫ অক্টোবর, ২০২৫",
  },
];

const events = [
  {
    id: 1,
    title: "বার্ষিক সাংস্কৃতিক অনুষ্ঠানের মহড়া",
    description: "বার্ষিক সাংস্কৃতিক অনুষ্ঠানের চূড়ান্ত মহড়া। সকল অংশগ্রহণকারীদের উপস্থিত থাকতে হবে।",
    date: "২৮ ডিসেম্বর, ২০২৫",
  },
  {
    id: 2,
    title: "বিজ্ঞান মেলা ২০২৪ পরিকল্পনা সভা",
    description: "আসন্ন বিজ্ঞান মেলার পরিকল্পনা সেশন। শিক্ষক ও সমন্বয়কারীদের প্রয়োজন।",
    date: "৫ জানুয়ারি, ২০২৬",
  },
  {
    id: 3,
    title: "জাতীয় বিজয় দিবস, ২০২৫",
    description: "বিশেষ অনুষ্ঠান ও পতাকা উত্তোলনের মাধ্যমে বিজয় দিবস উদযাপন।",
    date: "১৬ ডিসেম্বর, ২০২৫",
  },
  {
    id: 4,
    title: "আন্তঃস্কুল বিতর্ক প্রতিযোগিতা",
    description: "স্কুল অডিটোরিয়ামে আঞ্চলিক বিতর্ক চ্যাম্পিয়নশিপ ফাইনাল আয়োজন।",
    date: "১৫ নভেম্বর, ২০২৫",
  },
  {
    id: 5,
    title: "শিক্ষক দিবস উদযাপন",
    description: "শিক্ষকমণ্ডলীকে সম্মান জানাতে শিক্ষার্থীদের আয়োজিত সাংস্কৃতিক অনুষ্ঠান।",
    date: "৫ অক্টোবর, ২০২৫",
  },
];

const news = [
  {
    id: 1,
    headline: "জাতীয় গণিত অলিম্পিয়াডে নর্থভিউ শিক্ষার্থীদের সাফল্য",
    summary: "আমাদের শিক্ষার্থীরা জাতীয় গণিত অলিম্পিয়াড ২০২৩-এ শীর্ষ স্থান অর্জন করেছে। প্রতিযোগিতায় ৫০টিরও বেশি স্কুল অংশগ্রহণ করেছিল।",
    date: "২২ ডিসেম্বর, ২০২৩",
  },
  {
    id: 2,
    headline: "আধুনিক সুবিধা সহ নতুন লাইব্রেরি উদ্বোধন",
    summary: "ডিজিটাল রিসোর্স এবং পড়ার জোন সহ অত্যাধুনিক লাইব্রেরি এখন শিক্ষার্থীদের জন্য উন্মুক্ত।",
    date: "১৮ ডিসেম্বর, ২০২৩",
  },
  {
    id: 3,
    headline: "কমিউনিটি সেবা কার্যক্রম সফল",
    summary: "শিক্ষার্থীরা স্থানীয় বাসিন্দাদের উপকারে আসে এমন কমিউনিটি সেবা কার্যক্রমে অংশগ্রহণ করেছে।",
    date: "১২ ডিসেম্বর, ২০২৩",
  },
  {
    id: 4,
    headline: "স্কুল ফুটবল দল আঞ্চলিক কাপ জয়",
    summary: "অনূর্ধ্ব-১৬ ফুটবল দল সেন্ট জেভিয়ার্সকে হারিয়ে আঞ্চলিক ট্রফি ঘরে এনেছে। দলের সকল সদস্যকে অভিনন্দন।",
    date: "২ নভেম্বর, ২০২৫",
  },
  {
    id: 5,
    headline: "নতুন সোলার প্যানেল স্থাপন",
    summary: "স্কুল মূল ভবনে নতুন সোলার প্যানেল স্থাপনের মাধ্যমে ৫০% নবায়নযোগ্য শক্তিতে রূপান্তরিত হয়েছে।",
    date: "২০ আগস্ট, ২০২৫",
  },
];

const NewsEventsSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">আপডেট থাকুন</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
            সংবাদ, অনুষ্ঠান ও বিজ্ঞপ্তি
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Notice Board */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-primary rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-primary-foreground">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                নোটিশ বোর্ড
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {notices.slice(0, 5).map((notice) => (
                  <div key={notice.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {notice.title}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{notice.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {notice.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Link to="/notices">
                  <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/10 group">
                    সকল বিজ্ঞপ্তি দেখুন
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Latest Events */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-forest rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-primary-foreground">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                সর্বশেষ অনুষ্ঠান
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {events.slice(0, 5).map((event) => (
                  <div key={event.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-foreground group-hover:text-forest transition-colors line-clamp-2">
                        {event.title}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{event.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {event.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Link to="/events">
                  <Button variant="ghost" className="w-full text-forest hover:text-forest hover:bg-forest/10 group">
                    সকল অনুষ্ঠান দেখুন
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Latest News */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-secondary rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-secondary-foreground">
                <div className="w-10 h-10 bg-secondary-foreground/20 rounded-lg flex items-center justify-center">
                  <Newspaper className="w-5 h-5" />
                </div>
                সর্বশেষ সংবাদ
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {news.slice(0, 5).map((item) => (
                  <div key={item.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <h4 className="font-semibold text-foreground group-hover:text-secondary transition-colors line-clamp-2 mb-2">
                      {item.headline}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{item.summary}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {item.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Link to="/news">
                  <Button variant="ghost" className="w-full text-gold-dark hover:text-gold-dark hover:bg-secondary/20 group">
                    সকল সংবাদ দেখুন
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;