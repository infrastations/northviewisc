import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const WelcomeMessage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      {/* Page Header */}
      <section className="gradient-maroon py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Welcome Message
            </h1>
            <p className="text-primary-foreground/80 text-lg">স্বাগত বার্তা</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl shadow-card p-8 md:p-12">
              {/* Decorative Header */}
              <div className="text-center mb-10">
                <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                  আস্সালামু আলাইকুম ওয়ারাহমাতুল্লাহ
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mt-4">
                  Northview International School & College
                </h2>
                <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
              </div>

              {/* Full Welcome Message */}
              <div className="prose prose-lg max-w-none">
                <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
                  Northview International School & College​​ - এর পক্ষ থেকে জানাই স্বাগতম ও শুভেচ্ছা। পৃথিবীর সাথে তাল মিলিয়ে দেশ যখন এগিয়ে যাচ্ছে আমরা কেন তাহলে অন্যদের চেয়ে পিছিয়ে থাকবো? আপনারা জেনে আনন্দিত হবেন যে, বাংলা একাডেমী কর্তৃক নির্ধারিত শুদ্ধ উচ্চারণের অঙ্গীকার নিয়ে আমরা সৃজনশীল শিক্ষা দানের উদ্দেশ্যে যুগোপযোগী ও আধুনিক স্কুল প্রতিষ্ঠার লক্ষ্যে একটি যুগান্তকারী উদ্যোগ গ্রহণ করেছি।
                </p>

                <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
                  খিলক্ষেত এলাকায় অসংখ্য স্কুল গড়ে উঠেছে। কিন্তু সত্যিকার অর্থে ভালো স্কুলের সংখ্যা খুবই কম। সেক্ষেত্রে আমাদের প্রতিষ্ঠানটি এ অভাব পূরণে একটি ব্যতিক্রমী প্রচেষ্ঠা। ভবিষ্যত প্রজন্মকে তাদের সুপ্ত প্রতিভার যথাযথ বিকাশ ঘটিয়ে শারীরিক, মানসিক, চারিত্রিক, সামাজিক ও ধর্মীয় মূল্যবোধে উদ্ধুদ্ধ করে তোলার লক্ষ্যে সুদূর প্রসারী পরিকল্পনা হাতে নিয়েছি।
                </p>

                <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
                  মেধাবী শিক্ষকগণের উচ্ছল উদ্দীপনায় সুশিক্ষার এক অপূর্ব পরিবেশ গড়ে তোলা হয়েছে। শিক্ষার্থীরা যাতে করে তাদের প্রতিভা বিকাশের উপযুক্ত ক্ষেত্র খুঁজে পায়। সাধারণ শিক্ষার পাশাপাশি ব্যক্তিগত জীবনে ধর্মীয় শিক্ষার অনুশাসন, মানবিক মূল্যবোধ ও কম্পিউটার শিক্ষা কর্মসূচীর বাস্তবায়নের মাধ্যমে বিজ্ঞান মনস্ক দৃষ্টিভঙ্গি অর্জনের মধ্য দিয়ে প্রকৃত শিক্ষা লাভের পথ নির্দেশ করাই এই প্রতিষ্ঠানের মূল লক্ষ্য।
                </p>

                <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
                  বাংলা ভাষার যথাযথ অনুশীলনের পাশাপাশি ইংরেজি ভাষাকে দ্বিতীয় ভাষার মর্যাদা দিয়ে উচ্চ শিক্ষার ক্ষেত্রে ভাষাগত দূর্বলতা নির্মূল করার দ্বার উন্মুক্ত করবে আশা করি। সাথে সাথে চিত্রাঙ্কন, সাহিত্য চর্চা, সাংস্কৃতিক কর্মসূচী, খেলাধুলা, শিক্ষা সফর তাদের মেধা বিকাশে ইতিবাচক সুফল বয়ে আনবে।
                </p>

                <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
                  আমরা আশা করি, অভিভাবক ও ছাত্র-ছাত্রীদের যুগোপযোগী চাহিদা মেটাতে এবং তাদের সুশিক্ষা লাভের সকল সুযোগ সম্প্রসারণ করতে সক্ষম হব ইন্শাল্লাহ।
                </p>
              </div>

              {/* Back Button */}
              <div className="mt-10 pt-8 border-t border-border">
                <Link to="/">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <ArrowLeft className="mr-2 w-4 h-4" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WelcomeMessage;
