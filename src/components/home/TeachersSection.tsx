import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";

const teachers = [
  { name: "Mr. Rahman", role: "Principal", subject: "Administration", gender: "male" },
  { name: "Mrs. Fatima", role: "Vice Principal", subject: "English", gender: "female" },
  { name: "Mr. Karim", role: "Senior Teacher", subject: "Mathematics", gender: "male" },
  { name: "Mrs. Nasreen", role: "Senior Teacher", subject: "Science", gender: "female" },
  { name: "Mr. Hasan", role: "Teacher", subject: "Bengali", gender: "male" },
  { name: "Mrs. Sultana", role: "Teacher", subject: "Religion", gender: "female" },
  { name: "Mr. Ahmed", role: "Teacher", subject: "ICT", gender: "male" },
  { name: "Mrs. Akter", role: "Teacher", subject: "Art & Craft", gender: "female" },
];

const TeachersSection = () => {
  const getPlaceholderImage = (gender: string) => {
    return gender === "male"
      ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
      : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face";
  };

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, index) => (
            <Card
              key={index}
              className="bg-card border-none shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 group overflow-hidden"
            >
              <div className="relative">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={getPlaceholderImage(teacher.gender)}
                    alt={teacher.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-4 pt-12">
                  <span className="text-secondary text-sm font-medium">{teacher.subject}</span>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">{teacher.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{teacher.role}</p>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <Phone className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
