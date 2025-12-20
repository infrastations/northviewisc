import AboutPageLayout from "@/components/AboutPageLayout";

const DirectorsMessage = () => {
  return (
    <AboutPageLayout title="Message of Directors" bengaliTitle="পরিচালনা পর্ষদের বাণী">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
          নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজের পরিচালনা পর্ষদ সবসময় শিক্ষার মানোন্নয়ন এবং আধুনিক সুযোগ-সুবিধা নিশ্চিত করতে সচেষ্ট। দক্ষ শিক্ষক নিয়োগ থেকে শুরু করে ল্যাবরেটরি ও কম্পিউটার ল্যাব স্থাপন পর্যন্ত প্রতিটি পদক্ষেপে আমরা শ্রেষ্ঠত্ব বজায় রাখার চেষ্টা করি।
        </p>
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          আমরা বিশ্বাস করি, আমাদের সঠিক দিকনির্দেশনা এবং উন্নত ব্যবস্থাপনা শিক্ষার্থীদের সাফল্যের পথে এগিয়ে নিয়ে যাবে।
        </p>
      </div>
    </AboutPageLayout>
  );
};

export default DirectorsMessage;
