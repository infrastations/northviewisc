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
import activity1 from "@/assets/activity-1.png";
import activity2 from "@/assets/activity-2.png";
import activity3 from "@/assets/activity-3.png";
import activity4 from "@/assets/activity-4.png";
import activity5 from "@/assets/activity-5.png";
import activity6 from "@/assets/activity-6.png";
import activity7 from "@/assets/activity-7.png";
import activity8 from "@/assets/activity-8.png";
import activity9 from "@/assets/activity-9.png";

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
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {classroomImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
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
        </div>

        {/* Co-curricular Gallery */}
        <div>
          <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center font-bengali">
            সহঃশিক্ষা ও সাংস্কৃতিক কর্মসূচী
          </h3>
          <p className="text-muted-foreground text-center mb-8">Co-curricular & Cultural Activities</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {activityImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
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
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Full view"
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
