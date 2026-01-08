import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FileText, ArrowLeft, BookOpen, LayoutGrid, List } from "lucide-react";

// Helper function to convert numbers to Bangla numerals
const toBanglaNumber = (num: number): string => {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().split('').map(digit => banglaDigits[parseInt(digit)] || digit).join('');
};
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { curriculumData, digitalContentLinks } from "@/data/curriculumData";

const DigitalContent = () => {
  const { slug } = useParams<{ slug: string }>();
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const classData = curriculumData.find((c) => c.slug === slug);

  if (!classData) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">শ্রেণি খুঁজে পাওয়া যায়নি</h1>
          <Link to="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              হোমে ফিরে যান
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-primary-foreground/30 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 border border-primary-foreground/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary-foreground/10 rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-4 h-4 text-secondary" />
              <span className="text-primary-foreground text-sm font-medium">শিক্ষাবর্ষ {classData.academicYear}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-4">
              {classData.academicYear} শিক্ষাবর্ষের প্রাথমিক স্তরের
            </h1>
            <p className="text-xl md:text-2xl text-secondary font-semibold mb-6">
              {classData.classNameBangla} শ্রেণির পাঠ্যপুস্তক
            </p>
            <p className="text-primary-foreground/80 text-lg">
              মোট পাঠ্যপুস্তক: {toBanglaNumber(classData.subjects.length)}টি
            </p>
          </div>
        </div>
      </section>

      {/* Navigation & Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Back Button & View Toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <Link to="/">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                হোমে ফিরে যান
              </Button>
            </Link>

            <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
              <Button
                variant={viewMode === "table" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("table")}
                className="gap-2"
              >
                <List className="w-4 h-4" />
                টেবিল
              </Button>
              <Button
                variant={viewMode === "card" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("card")}
                className="gap-2"
              >
                <LayoutGrid className="w-4 h-4" />
                কার্ড
              </Button>
            </div>
          </div>

          {/* Quick Navigation */}
          <Card className="mb-8 border-primary/20">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                অন্যান্য শ্রেণি
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {digitalContentLinks.map((link) => (
                  <Link key={link.path} to={link.path}>
                    <Button
                      variant={link.path === `/digital-content/${slug}` ? "default" : "outline"}
                      size="sm"
                      className="text-sm"
                    >
                      {link.title}
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Table View */}
          {viewMode === "table" && (
            <Card className="overflow-hidden border-primary/20 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <FileText className="w-5 h-5" />
                  পাঠ্যপুস্তকের তালিকা
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="font-bold text-center w-20">ক্রমিক</TableHead>
                      <TableHead className="font-bold">পাঠ্যপুস্তকের নাম</TableHead>
                      <TableHead className="font-bold text-center w-32">বাংলা ভার্সন</TableHead>
                      <TableHead className="font-bold text-center w-32">ইংরেজি ভার্সন</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classData.subjects.map((subject, index) => (
                      <TableRow 
                        key={subject.id} 
                        className={`transition-colors hover:bg-primary/5 ${index % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
                      >
                        <TableCell className="text-center font-medium text-muted-foreground">
                          {subject.id}।
                        </TableCell>
                        <TableCell className="font-medium text-foreground">
                          {subject.name}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.pdfBangla && (
                            <a
                              href={subject.pdfBangla}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center w-12 h-12 bg-red-100 hover:bg-red-200 rounded-lg transition-all hover:scale-110 group"
                              title="বাংলা ভার্সন ডাউনলোড করুন"
                            >
                              <div className="text-center">
                                <FileText className="w-6 h-6 text-red-600 mx-auto" />
                                <span className="text-[10px] text-red-600 font-bold">PDF</span>
                              </div>
                            </a>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.pdfEnglish && (
                            <a
                              href={subject.pdfEnglish}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center w-12 h-12 bg-red-100 hover:bg-red-200 rounded-lg transition-all hover:scale-110 group"
                              title="ইংরেজি ভার্সন ডাউনলোড করুন"
                            >
                              <div className="text-center">
                                <FileText className="w-6 h-6 text-red-600 mx-auto" />
                                <span className="text-[10px] text-red-600 font-bold">PDF</span>
                              </div>
                            </a>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Card View */}
          {viewMode === "card" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classData.subjects.map((subject) => (
                <Card
                  key={subject.id}
                  className="group hover:shadow-xl transition-all duration-300 border-primary/10 hover:border-primary/30 overflow-hidden"
                >
                  <CardHeader className="bg-gradient-to-br from-primary/5 to-primary/10 pb-4">
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                        {subject.id}
                      </span>
                      <BookOpen className="w-6 h-6 text-primary/50 group-hover:text-primary transition-colors" />
                    </div>
                    <CardTitle className="text-lg mt-3 text-foreground group-hover:text-primary transition-colors">
                      {subject.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="flex gap-3">
                      {subject.pdfBangla && (
                        <a
                          href={subject.pdfBangla}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button
                            variant="outline"
                            className="w-full gap-2 border-red-200 hover:bg-red-50 hover:border-red-300 text-red-600"
                          >
                            <FileText className="w-4 h-4" />
                            বাংলা
                          </Button>
                        </a>
                      )}
                      {subject.pdfEnglish && (
                        <a
                          href={subject.pdfEnglish}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button
                            variant="outline"
                            className="w-full gap-2 border-red-200 hover:bg-red-50 hover:border-red-300 text-red-600"
                          >
                            <FileText className="w-4 h-4" />
                            ইংরেজি
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default DigitalContent;
