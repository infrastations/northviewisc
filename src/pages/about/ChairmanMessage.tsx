import AboutPageLayout from "@/components/AboutPageLayout";

const ChairmanMessage = () => {
  return (
    <AboutPageLayout title="Message of Chairman" bengaliTitle="চেয়ারম্যানের বাণী">
      <div className="prose prose-lg max-w-none">
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg mb-6">
          শিক্ষাই জাতির মেরুদণ্ড এবং একটি উন্নত জাতি গঠনের প্রধান হাতিয়ার। নর্থভিউ ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ এমন একটি শিক্ষা ব্যবস্থা গড়ে তুলতে প্রতিশ্রুতিবদ্ধ যেখানে প্রতিটি শিক্ষার্থী নৈতিকতা ও আধুনিক শিক্ষার সমন্বয়ে নিজেকে বিকশিত করতে পারে।
        </p>
        <p className="text-foreground/90 leading-relaxed font-bengali text-lg">
          আমাদের লক্ষ্য কেবল পুঁথিগত বিদ্যা নয়, বরং শিক্ষার্থীদের একবিংশ শতাব্দীর চ্যালেঞ্জ মোকাবিলায় যোগ্য করে গড়ে তোলা। আমরা আশা করি অভিভাবক ও শিক্ষকদের সম্মিলিত প্রচেষ্টায় আমরা আমাদের লক্ষ্যে পৌঁছাতে পারব।
        </p>
      </div>
    </AboutPageLayout>
  );
};

export default ChairmanMessage;
