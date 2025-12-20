import { Card, CardContent } from "@/components/ui/card";
import maleAvatar from "@/assets/male-avatar.png";
import femaleAvatar from "@/assets/female-avatar.png";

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

const TeachersSection = () => {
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
          {teachers.map((teacher, index) => (
            <Card
              key={index}
              className="bg-card border-none shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 group overflow-hidden"
            >
              <div className="relative">
                <div className="aspect-square overflow-hidden bg-muted flex items-center justify-center p-4">
                  <img
                    src={teacher.gender === "male" ? maleAvatar : femaleAvatar}
                    alt={teacher.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <CardContent className="p-4 text-center">
                <h3 className="font-display font-semibold text-sm md:text-base text-foreground mb-1 line-clamp-2">{teacher.name}</h3>
                <p className="text-xs md:text-sm text-primary font-medium">{teacher.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
