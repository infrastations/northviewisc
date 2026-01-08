import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { facilitiesData } from "@/data/facilitiesData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Monitor, Presentation, Laptop, ClipboardCheck, MessageSquare, BarChart3, CreditCard, BookOpen, Cpu, Bus } from "lucide-react";
import { IdCard } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Presentation,
  Laptop,
  ClipboardCheck,
  MessageSquare,
  BarChart3,
  CreditCard,
  BookOpen,
  Cpu,
  IdCard,
  Bus,
};

const FacilityPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const facility = facilitiesData.find((f) => f.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!facility) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Facility Not Found</h1>
          <Link to="/">
            <Button>Go Back Home</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const IconComponent = iconMap[facility.icon] || Monitor;
  const currentIndex = facilitiesData.findIndex((f) => f.slug === slug);
  const prevFacility = currentIndex > 0 ? facilitiesData[currentIndex - 1] : null;
  const nextFacility = currentIndex < facilitiesData.length - 1 ? facilitiesData[currentIndex + 1] : null;

  return (
    <Layout>
      {/* Hero Section */}
      <section className={`relative py-20 bg-gradient-to-br ${facility.color} overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <IconComponent className="w-10 h-10 text-white" />
            </div>
            <div>
              <Badge className="bg-white/20 text-white border-white/30 mb-3">
                School Facility
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-2">
                {facility.title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl">
                {facility.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Description */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                    About This Facility
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {facility.description}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Key Features */}
            <div>
              <Card className={`border-0 shadow-lg bg-gradient-to-br ${facility.color} text-white`}>
                <CardContent className="p-8">
                  <h3 className="text-xl font-display font-bold mb-6">
                    Key Features
                  </h3>
                  <ul className="space-y-4">
                    {facility.important_mentions.map((mention, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                        <span className="text-white/90">{mention}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-border">
            {prevFacility ? (
              <Link to={`/facilities/${prevFacility.slug}`}>
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  {prevFacility.title}
                </Button>
              </Link>
            ) : (
              <div />
            )}
            
            {nextFacility && (
              <Link to={`/facilities/${nextFacility.slug}`}>
                <Button className={`gap-2 bg-gradient-to-r ${nextFacility.color} text-white border-0`}>
                  {nextFacility.title}
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* All Facilities Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Explore All Facilities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {facilitiesData.map((f) => {
              const FIcon = iconMap[f.icon] || Monitor;
              const isActive = f.slug === slug;
              return (
                <Link
                  key={f.slug}
                  to={`/facilities/${f.slug}`}
                  className={`p-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-br ${f.color} text-white shadow-lg`
                      : "bg-card hover:shadow-md border border-border hover:border-primary/30"
                  }`}
                >
                  <FIcon className={`w-6 h-6 mb-2 ${isActive ? "text-white" : "text-primary"}`} />
                  <p className={`text-sm font-medium ${isActive ? "text-white" : "text-foreground"}`}>
                    {f.title}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FacilityPage;
