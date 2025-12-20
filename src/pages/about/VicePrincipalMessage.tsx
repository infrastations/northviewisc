import AboutPageLayout from "@/components/AboutPageLayout";

const VicePrincipalMessage = () => {
  return (
    <AboutPageLayout title="Message of Vice Principal" bengaliTitle="উপাধ্যক্ষের বাণী">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
          শৃঙ্খলাই জীবন এবং সাফল্যের চাবিকাঠি। আমাদের প্রতিষ্ঠানে আমরা শিক্ষার্থীদের একাডেমিক পড়াশোনার পাশাপাশি শৃঙ্খলা এবং নিয়মিত ডায়েরি মূল্যায়নের ওপর বিশেষ গুরুত্ব দেই।
        </p>
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          প্রতিটি শিক্ষার্থীর ব্যক্তিগত মেধা বিকাশে আমাদের শিক্ষকমণ্ডলী সর্বদা নিবিড় পর্যবেক্ষণ করেন। আমরা চাই আমাদের শিক্ষার্থীরা যেন সুশৃঙ্খল এবং স্বনির্ভর মানুষ হিসেবে গড়ে ওঠে।
        </p>
      </div>
    </AboutPageLayout>
  );
};

export default VicePrincipalMessage;
