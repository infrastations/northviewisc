import AboutPageLayout from "@/components/AboutPageLayout";

const SchoolSpeech = () => {
  return (
    <AboutPageLayout title="Your School Speech" bengaliTitle="স্কুল পরিচিতি">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
          নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ-এর পক্ষ থেকে জানাই স্বাগতম ও শুভেচ্ছা। আধুনিক বিশ্বের সাথে তাল মিলিয়ে বাংলা একাডেমী কর্তৃক নির্ধারিত শুদ্ধ উচ্চারণের অঙ্গীকার নিয়ে আমরা সৃজনশীল শিক্ষা দানের উদ্দেশ্যে এই যুগান্তকারী উদ্যোগ গ্রহণ করেছি।
        </p>
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          আমাদের মূল লক্ষ্য হলো শিক্ষার্থীদের সুপ্ত প্রতিভার যথাযথ বিকাশ ঘটিয়ে তাদের শারীরিক, মানসিক, চারিত্রিক ও ধর্মীয় মূল্যবোধে উদ্বুদ্ধ করে তোলা। এখানে সাধারণ শিক্ষার পাশাপাশি ধর্মীয় অনুশাসন, মানবিক মূল্যবোধ এবং কম্পিউটার শিক্ষার মাধ্যমে শিক্ষার্থীদের বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি অর্জনে সহায়তা করা হয়।
        </p>
      </div>
    </AboutPageLayout>
  );
};

export default SchoolSpeech;
