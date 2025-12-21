import { Card, CardContent } from "@/components/ui/card";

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

// Color palettes for variety
const bgColors = [
  "#E8F5E9", "#E3F2FD", "#FFF3E0", "#F3E5F5", "#E0F7FA",
  "#FBE9E7", "#E8EAF6", "#F1F8E9", "#FCE4EC", "#E0F2F1",
  "#FFF8E1", "#EDE7F6", "#E1F5FE", "#FFEBEE", "#F9FBE7",
];

const dressColors = [
  "#1565C0", "#7B1FA2", "#C62828", "#00838F", "#558B2F",
  "#6A1B9A", "#AD1457", "#00695C", "#4527A0", "#D84315",
  "#1976D2", "#8E24AA", "#E53935", "#0097A7", "#689F38",
];

const skinTones = [
  "#FFDBB4", "#EAC086", "#D4A574", "#C4A072", "#DEB887",
];

interface AvatarProps {
  gender: string;
  index: number;
}

const TeacherAvatar = ({ gender, index }: AvatarProps) => {
  const bgColor = bgColors[index % bgColors.length];
  const dressColor = dressColors[index % dressColors.length];
  const skinTone = skinTones[index % skinTones.length];

  if (gender === "male") {
    return (
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Background */}
        <rect width="200" height="200" fill={bgColor} />
        
        {/* Body/Shirt */}
        <ellipse cx="100" cy="220" rx="70" ry="60" fill={dressColor} />
        
        {/* Neck */}
        <rect x="85" y="130" width="30" height="25" fill={skinTone} />
        
        {/* Head */}
        <ellipse cx="100" cy="95" rx="45" ry="50" fill={skinTone} />
        
        {/* Hair */}
        <ellipse cx="100" cy="60" rx="40" ry="25" fill="#2C1810" />
        <rect x="60" y="55" width="80" height="20" fill="#2C1810" rx="5" />
        
        {/* Eyes */}
        <ellipse cx="82" cy="95" rx="5" ry="4" fill="#2C1810" />
        <ellipse cx="118" cy="95" rx="5" ry="4" fill="#2C1810" />
        
        {/* Eyebrows */}
        <path d="M72 85 Q82 82, 92 85" stroke="#2C1810" strokeWidth="2" fill="none" />
        <path d="M108 85 Q118 82, 128 85" stroke="#2C1810" strokeWidth="2" fill="none" />
        
        {/* Nose */}
        <path d="M100 95 L100 110 L95 115" stroke={skinTone} strokeWidth="3" fill="none" style={{ filter: "brightness(0.85)" }} />
        
        {/* Smile */}
        <path d="M85 125 Q100 135, 115 125" stroke="#B8877A" strokeWidth="2" fill="none" />
        
        {/* Collar */}
        <path d="M75 155 L100 175 L125 155" stroke="white" strokeWidth="3" fill="white" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {/* Background */}
      <rect width="200" height="200" fill={bgColor} />
      
      {/* Body/Dress with Hijab extension */}
      <ellipse cx="100" cy="220" rx="70" ry="60" fill={dressColor} />
      
      {/* Hijab/Scarf */}
      <ellipse cx="100" cy="100" rx="55" ry="65" fill={dressColor} />
      <ellipse cx="100" cy="85" rx="50" ry="50" fill={dressColor} />
      
      {/* Face opening */}
      <ellipse cx="100" cy="95" rx="38" ry="42" fill={skinTone} />
      
      {/* Eyes */}
      <ellipse cx="85" cy="90" rx="4" ry="3.5" fill="#2C1810" />
      <ellipse cx="115" cy="90" rx="4" ry="3.5" fill="#2C1810" />
      
      {/* Eyelashes */}
      <path d="M79 87 L81 85" stroke="#2C1810" strokeWidth="1" />
      <path d="M83 86 L84 84" stroke="#2C1810" strokeWidth="1" />
      <path d="M87 86 L88 84" stroke="#2C1810" strokeWidth="1" />
      <path d="M113 86 L112 84" stroke="#2C1810" strokeWidth="1" />
      <path d="M117 86 L116 84" stroke="#2C1810" strokeWidth="1" />
      <path d="M121 87 L119 85" stroke="#2C1810" strokeWidth="1" />
      
      {/* Eyebrows */}
      <path d="M77 82 Q85 79, 93 82" stroke="#2C1810" strokeWidth="1.5" fill="none" />
      <path d="M107 82 Q115 79, 123 82" stroke="#2C1810" strokeWidth="1.5" fill="none" />
      
      {/* Nose */}
      <ellipse cx="100" cy="102" rx="3" ry="4" fill={skinTone} style={{ filter: "brightness(0.9)" }} />
      
      {/* Smile */}
      <path d="M88 115 Q100 123, 112 115" stroke="#C4877A" strokeWidth="2" fill="none" />
      
      {/* Lips */}
      <ellipse cx="100" cy="117" rx="8" ry="3" fill="#D4908A" />
    </svg>
  );
};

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
                <div className="aspect-square overflow-hidden">
                  <TeacherAvatar gender={teacher.gender} index={index} />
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
