import AboutPageLayout from "@/components/AboutPageLayout";

const PrincipalMessage = () => {
  return (
    <AboutPageLayout title="Message of Principal" bengaliTitle="অধ্যক্ষের বাণী">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
          সুশিক্ষার এক অপূর্ব পরিবেশ নিয়ে নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ তার যাত্রা অব্যাহত রেখেছে। আমাদের লক্ষ্য হলো শিক্ষার্থীদের আন্তর্জাতিক মানের ইংরেজি শিক্ষার পাশাপাশি বাংলা ভাষার যথাযথ অনুশীলন নিশ্চিত করা।
        </p>
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          আমরা শিক্ষার্থীদের তাত্ত্বিক জ্ঞানের পাশাপাশি ব্যবহারিক শিক্ষা ও সৃজনশীল কর্মকাণ্ডে অংশগ্রহণে উৎসাহিত করি। অভিভাবকবৃন্দের সহযোগিতা ও আমাদের শিক্ষকগণের ঐকান্তিক প্রচেষ্টাই আমাদের মূল শক্তি।
        </p>
      </div>
    </AboutPageLayout>
  );
};

export default PrincipalMessage;
