import { useState } from "react";
import { X } from "lucide-react";
import classroom1 from "@/assets/classroom-1.png";
import classroom2 from "@/assets/classroom-2.png";
import classroom3 from "@/assets/classroom-3.png";
import classroom4 from "@/assets/classroom-4.png";
import classroom5 from "@/assets/classroom-5.png";
import classroom6 from "@/assets/classroom-6.png";
import classroom7 from "@/assets/classroom-7.png";
import classroom8 from "@/assets/classroom-8.png";
import classroom9 from "@/assets/classroom-9.png";
import classroom10 from "@/assets/classroom-10.png";
import classroom11 from "@/assets/classroom-11.png";
import classroom12 from "@/assets/classroom-12.png";
import activity1 from "@/assets/activity-1.png";
import activity2 from "@/assets/activity-2.png";
import activity3 from "@/assets/activity-3.png";
import activity4 from "@/assets/activity-4.png";
import activity5 from "@/assets/activity-5.png";
import activity6 from "@/assets/activity-6.png";
import activity7 from "@/assets/activity-7.png";
import activity8 from "@/assets/activity-8.png";
import activity9 from "@/assets/activity-9.png";
import activity10 from "@/assets/activity-10.png";
import activity11 from "@/assets/activity-11.png";
import activity12 from "@/assets/activity-12.png";
import science1 from "@/assets/science-1.png";
import science2 from "@/assets/science-2.png";
import science3 from "@/assets/science-3.png";
import science4 from "@/assets/science-4.png";
import science5 from "@/assets/science-5.png";
import science6 from "@/assets/science-6.png";
import science7 from "@/assets/science-7.png";
import science8 from "@/assets/science-8.png";
import science9 from "@/assets/science-9.png";
import science10 from "@/assets/science-10.png";
import sports1 from "@/assets/sports-1.png";
import sports2 from "@/assets/sports-2.png";
import sports3 from "@/assets/sports-3.png";
import sports4 from "@/assets/sports-4.png";

const classroomImages = [
  { src: classroom1, alt: "Classroom Activities 1" },
  { src: classroom2, alt: "Classroom Activities 2" },
  { src: classroom3, alt: "Classroom Activities 3" },
  { src: classroom4, alt: "Classroom Activities 4" },
  { src: classroom5, alt: "Classroom Activities 5" },
  { src: classroom6, alt: "Classroom Activities 6" },
  { src: classroom7, alt: "Classroom Activities 7" },
  { src: classroom8, alt: "Classroom Activities 8" },
  { src: classroom9, alt: "Classroom Activities 9" },
  { src: classroom10, alt: "Classroom Activities 10" },
  { src: classroom11, alt: "Classroom Activities 11" },
  { src: classroom12, alt: "Classroom Activities 12" },
];

const activityImages = [
  { src: activity1, alt: "Co-curricular Activities 1" },
  { src: activity2, alt: "Co-curricular Activities 2" },
  { src: activity3, alt: "Co-curricular Activities 3" },
  { src: activity4, alt: "Co-curricular Activities 4" },
  { src: activity5, alt: "Co-curricular Activities 5" },
  { src: activity6, alt: "Co-curricular Activities 6" },
  { src: activity7, alt: "Co-curricular Activities 7" },
  { src: activity8, alt: "Co-curricular Activities 8" },
  { src: activity9, alt: "Co-curricular Activities 9" },
  { src: activity10, alt: "Co-curricular Activities 10" },
  { src: activity11, alt: "Co-curricular Activities 11" },
  { src: activity12, alt: "Co-curricular Activities 12" },
];

const scienceImages = [
  { src: science1, alt: "Science Fair & Debate 1" },
  { src: science2, alt: "Science Fair & Debate 2" },
  { src: science3, alt: "Science Fair & Debate 3" },
  { src: science4, alt: "Science Fair & Debate 4" },
  { src: science5, alt: "Science Fair & Debate 5" },
  { src: science6, alt: "Science Fair & Debate 6" },
  { src: science7, alt: "Science Fair & Debate 7" },
  { src: science8, alt: "Science Fair & Debate 8" },
  { src: science9, alt: "Science Fair & Debate 9" },
  { src: science10, alt: "Science Fair & Debate 10" },
];

const sportsImages = [
  { src: sports1, alt: "Sports & Parents Meeting 1" },
  { src: sports2, alt: "Sports & Parents Meeting 2" },
  { src: sports3, alt: "Sports & Parents Meeting 3" },
  { src: sports4, alt: "Sports & Parents Meeting 4" },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const ImageGrid = ({ images }: { images: { src: string; alt: string }[] }) => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div
          key={index}
          className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group shadow-md"
          onClick={() => setSelectedImage(image.src)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
            <span className="text-primary-foreground font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              View
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Gallery</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
            School Life in Pictures
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        {/* Classroom Gallery */}
        <div className="mb-16">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center font-bengali">
            ক্লাসরুম ও পাঠদান কার্যক্রম
          </h3>
          <p className="text-muted-foreground text-center mb-8">Classroom & Teaching Activities</p>
          <ImageGrid images={classroomImages} />
        </div>

        {/* Co-curricular Gallery */}
        <div className="mb-16">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center font-bengali">
            সহঃশিক্ষা ও সাংস্কৃতিক কর্মসূচী
          </h3>
          <p className="text-muted-foreground text-center mb-8">Co-curricular & Cultural Activities</p>
          <ImageGrid images={activityImages} />
        </div>

        {/* Science Fair & Debate Gallery */}
        <div className="mb-16">
          <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center font-bengali">
            বিজ্ঞান মেলা ও বিতর্ক প্রতিযোগিতা
          </h3>
          <p className="text-muted-foreground text-center mb-8">Science Fair & Debate Competition</p>
          <ImageGrid images={scienceImages} />
        </div>

        {/* Sports, Parents Meeting & Others Gallery */}
        <div>
          <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center font-bengali">
            খেলাধুলা, অভিভাবক মিটিং ও অন্যান্য
          </h3>
          <p className="text-muted-foreground text-center mb-8">Sports, Parents Meeting & Others</p>
          <ImageGrid images={sportsImages} />
        </div>
      </div>

      {/* Lightbox - Large Size */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Full view"
            className="w-full max-w-5xl max-h-[85vh] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
