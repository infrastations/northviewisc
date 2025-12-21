import { Card, CardContent } from "@/components/ui/card";

// Import male teacher images
import teacherMale1 from "@/assets/teacher-male-1.png";
import teacherMale2 from "@/assets/teacher-male-2.png";
import teacherMale3 from "@/assets/teacher-male-3.png";
import teacherMale4 from "@/assets/teacher-male-4.png";

// Import female teacher images
import teacherFemale1 from "@/assets/teacher-female-1.png";
import teacherFemale2 from "@/assets/teacher-female-2.png";
import teacherFemale3 from "@/assets/teacher-female-3.png";
import teacherFemale4 from "@/assets/teacher-female-4.png";
import teacherFemale5 from "@/assets/teacher-female-5.png";

const maleImages = [teacherMale1, teacherMale2, teacherMale3, teacherMale4];
const femaleImages = [teacherFemale1, teacherFemale2, teacherFemale3, teacherFemale4, teacherFemale5];

// Female indices that should use image 5 (2nd last - teacherFemale5)
const femaleIndicesForImage5 = [0, 3, 6, 10, 14, 18, 22, 25]; // 8 female teachers

const teachers = [
  { name: "Dr. Masudur Rahman", role: "Principal", gender: "male" },
  { name: "Rabey Akter", role: "Asst. Teacher", gender: "female" },
  { name: "Naznin Naher", role: "Asst. Teacher", gender: "female" },
  { name: "Israt Jahan", role: "Asst. Teacher", gender: "female" },
  { name: "Tuhina Akter", role: "Asst. Teacher", gender: "female" },
  { name: "Mahbuba Khanom Kokil", role: "Asst. Teacher", gender: "female" },
  { name: "Ayesha Khanam", role: "Asst. Teacher", gender: "female" },
  { name: "Shabekun Nahar Liza", role: "Asst. Teacher", gender: "female" },
  { name: "Eti Chowdhury", role: "Asst. Teacher", gender: "female" },
  { name: "Jenia Sultana", role: "Asst. Teacher", gender: "female" },
  { name: "Musharrat Kanti", role: "Asst. Teacher", gender: "female" },
  { name: "Afroja Akter Brishty", role: "Asst. Teacher", gender: "female" },
  { name: "Rahat Hossain", role: "Asst. Teacher", gender: "male" },
  { name: "Jannatul Fardous Mim", role: "Asst. Teacher", gender: "female" },
  { name: "Md. Jahid Hasan", role: "Asst. Teacher", gender: "male" },
  { name: "Bushra Jahan Bristi", role: "Asst. Teacher", gender: "female" },
  { name: "Mosarrof Hosen Farhad", role: "Asst. Teacher", gender: "male" },
  { name: "Antara Asima", role: "Asst. Teacher", gender: "female" },
  { name: "Sayma Akter", role: "Asst. Teacher", gender: "female" },
  { name: "Rabeya Sultana", role: "Asst. Teacher", gender: "female" },
  { name: "Nargis", role: "Asst. Teacher", gender: "female" },
  { name: "Zafrina Islam", role: "Asst. Teacher", gender: "female" },
  { name: "Fatemat Tuz Zohra", role: "Asst. Teacher", gender: "female" },
  { name: "Sabekun Nahar Nowrin", role: "Asst. Teacher", gender: "female" },
  { name: "Mohona Sarker Mitu", role: "Asst. Teacher", gender: "female" },
  { name: "MST Jemi Khatun", role: "Asst. Teacher", gender: "female" },
  { name: "Jannatul Tajmin Puspo", role: "Asst. Teacher", gender: "female" },
  { name: "Sanjida Ahmad", role: "Asst. Teacher", gender: "female" },
  { name: "Most. Homayra Khatun", role: "Asst. Teacher", gender: "female" },
  { name: "Sabina Esha", role: "Asst. Teacher", gender: "female" },
  { name: "Nurjahan Akter", role: "Asst. Teacher", gender: "female" },
];

const getTeacherImage = (gender: string, index: number, femaleIndex: number) => {
  if (gender === "male") {
    // Male teachers get images 1-4 in order based on their appearance order
    const maleTeachers = teachers.filter((t, i) => t.gender === "male" && i <= index);
    const maleOrder = maleTeachers.length - 1;
    return maleImages[maleOrder % maleImages.length];
  } else {
    // Check if this female should use image 5
    if (femaleIndicesForImage5.includes(femaleIndex)) {
      return teacherFemale5;
    }
    // Random assignment from first 4 female images
    const otherFemaleImages = [teacherFemale1, teacherFemale2, teacherFemale3, teacherFemale4];
    return otherFemaleImages[femaleIndex % otherFemaleImages.length];
  }
};

const TeachersSection = () => {
  let femaleCounter = 0;

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Faculty</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
            Meet Our Teachers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our dedicated team of experienced educators committed to nurturing young minds
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {teachers.map((teacher, index) => {
            const currentFemaleIndex = teacher.gender === "female" ? femaleCounter++ : -1;
            const image = getTeacherImage(teacher.gender, index, currentFemaleIndex);
            
            return (
              <Card
                key={index}
                className="bg-card border-none shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 group overflow-hidden"
              >
                <div className="relative">
                  <div className="aspect-square overflow-hidden flex items-center justify-center bg-muted/20">
                    <img 
                      src={image} 
                      alt={teacher.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="font-display font-semibold text-sm md:text-base text-foreground mb-1 line-clamp-2">{teacher.name}</h3>
                  <p className="text-xs md:text-sm text-primary font-medium">{teacher.role}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
