import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { GraduationCap, Search, FileText, Download, Printer } from "lucide-react";

const classOptions = [
  "English",
  "Pre-Play",
  "Play",
  "Nursery",
  "KG",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
];

const sectionOptions: Record<string, string[]> = {
  "English": ["A", "B"],
  "Pre-Play": ["A", "B"],
  "Play": ["A", "B", "C"],
  "Nursery": ["A", "B", "C"],
  "KG": ["A", "B", "C"],
  "One": ["A", "B", "C", "D"],
  "Two": ["A", "B", "C", "D"],
  "Three": ["A", "B", "C"],
  "Four": ["A", "B", "C"],
  "Five": ["A", "B"],
  "Six": ["A", "B"],
  "Seven": ["A", "B"],
  "Eight": ["A", "B"],
};

const mockResults = [
  { roll: 1, name: "Mohammad Arafat", subject: "All Subjects", marks: 892, grade: "A+", gpa: 5.0, status: "Pass" },
  { roll: 2, name: "Fatima Khatun", subject: "All Subjects", marks: 875, grade: "A+", gpa: 5.0, status: "Pass" },
  { roll: 3, name: "Abdul Rahman", subject: "All Subjects", marks: 820, grade: "A", gpa: 4.5, status: "Pass" },
  { roll: 4, name: "Ayesha Siddiqua", subject: "All Subjects", marks: 768, grade: "A-", gpa: 4.0, status: "Pass" },
  { roll: 5, name: "Md. Hasan Ali", subject: "All Subjects", marks: 654, grade: "B", gpa: 3.5, status: "Pass" },
  { roll: 6, name: "Rahima Begum", subject: "All Subjects", marks: 589, grade: "C", gpa: 2.5, status: "Pass" },
  { roll: 7, name: "Karim Uddin", subject: "All Subjects", marks: 312, grade: "F", gpa: 0.0, status: "Fail" },
];

const AcademicResult = () => {
  const [session, setSession] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [shift, setShift] = useState("Morning Shift");
  const [section, setSection] = useState("");
  const [term, setTerm] = useState("");
  const [examPart, setExamPart] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isFormValid = session && selectedClass && term;

  const handleSearch = () => {
    if (!isFormValid) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
    }, 1500);
  };

  const availableSections = selectedClass ? sectionOptions[selectedClass] || [] : [];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-muted/50 py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-display font-bold text-primary mb-3">Academic Result Portal</h1>
            <p className="text-muted-foreground text-lg">Search and view student academic performance</p>
          </div>

          {/* Search Form Card */}
          <Card className="max-w-4xl mx-auto shadow-elevated border-none mb-8">
            <CardHeader className="bg-gradient-to-r from-primary to-primary/80 rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-primary-foreground text-xl">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                Academic Result Search
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Session */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Session <span className="text-destructive">*</span></label>
                  <Select value={session} onValueChange={setSession}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors">
                      <SelectValue placeholder="Select Session" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Class */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Class <span className="text-destructive">*</span></label>
                  <Select value={selectedClass} onValueChange={(value) => { setSelectedClass(value); setSection(""); }}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors">
                      <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border max-h-60">
                      {classOptions.map((cls) => (
                        <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Shift */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Shift</label>
                  <Select value={shift} onValueChange={setShift}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors">
                      <SelectValue placeholder="Select Shift" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="Morning Shift">Morning Shift</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Section */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Section</label>
                  <Select value={section} onValueChange={setSection} disabled={!selectedClass}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors disabled:opacity-50">
                      <SelectValue placeholder={selectedClass ? "Select Section" : "Select class first"} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {availableSections.map((sec) => (
                        <SelectItem key={sec} value={sec}>{sec}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Term */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Term <span className="text-destructive">*</span></label>
                  <Select value={term} onValueChange={setTerm}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors">
                      <SelectValue placeholder="Select Term" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="1st Term">1st Term</SelectItem>
                      <SelectItem value="2nd Term">2nd Term</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Exam Part */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Exam Part</label>
                  <Select value={examPart} onValueChange={setExamPart}>
                    <SelectTrigger className="h-12 border-border/60 hover:border-primary/50 transition-colors">
                      <SelectValue placeholder="Select Exam Part" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="Monthly Test">Monthly Test</SelectItem>
                      <SelectItem value="Semester Test">Semester Test</SelectItem>
                      <SelectItem value="Class Test">Class Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Search Button */}
              <div className="mt-8 flex justify-center">
                <Button
                  onClick={handleSearch}
                  disabled={!isFormValid || isLoading}
                  className="h-14 px-12 text-lg font-semibold bg-gradient-to-r from-primary to-forest hover:from-primary/90 hover:to-forest/90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                      Searching...
                    </div>
                  ) : (
                    <>
                      <Search className="w-5 h-5 mr-2" />
                      Search Result
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Table */}
          {!showResults && !isLoading && (
            <div className="max-w-4xl mx-auto">
              <Card className="shadow-card border-none">
                <CardContent className="py-16">
                  <div className="text-center">
                    <FileText className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-muted-foreground mb-2">Search to view student results</h3>
                    <p className="text-muted-foreground/70">Fill in the required fields and click search</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {isLoading && (
            <div className="max-w-4xl mx-auto">
              <Card className="shadow-card border-none">
                <CardContent className="py-8">
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-12 bg-muted/50 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {showResults && !isLoading && (
            <div className="max-w-6xl mx-auto">
              <Card className="shadow-elevated border-none">
                <CardHeader className="bg-gradient-to-r from-forest to-forest/80 rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3 text-primary-foreground text-xl">
                      <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      Student Academic Result
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm" className="gap-2">
                        <Printer className="w-4 h-4" />
                        Print
                      </Button>
                      <Button variant="secondary" size="sm" className="gap-2">
                        <Download className="w-4 h-4" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-4 bg-muted/30 border-b border-border">
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span><strong>Session:</strong> {session}</span>
                      <span><strong>Class:</strong> {selectedClass}</span>
                      <span><strong>Section:</strong> {section || "All"}</span>
                      <span><strong>Term:</strong> {term}</span>
                      <span><strong>Exam:</strong> {examPart || "All"}</span>
                    </div>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/50">
                        <TableHead className="font-semibold">Roll No</TableHead>
                        <TableHead className="font-semibold">Student Name</TableHead>
                        <TableHead className="font-semibold hidden md:table-cell">Subject</TableHead>
                        <TableHead className="font-semibold text-center">Marks</TableHead>
                        <TableHead className="font-semibold text-center">Grade</TableHead>
                        <TableHead className="font-semibold text-center">GPA</TableHead>
                        <TableHead className="font-semibold text-center">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockResults.map((result, index) => (
                        <TableRow key={result.roll} className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                          <TableCell className="font-medium">{result.roll}</TableCell>
                          <TableCell className="font-medium">{result.name}</TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground">{result.subject}</TableCell>
                          <TableCell className="text-center">{result.marks}</TableCell>
                          <TableCell className="text-center font-semibold">{result.grade}</TableCell>
                          <TableCell className="text-center">{result.gpa.toFixed(2)}</TableCell>
                          <TableCell className="text-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              result.status === "Pass" 
                                ? "bg-forest/20 text-forest" 
                                : "bg-destructive/20 text-destructive"
                            }`}>
                              {result.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AcademicResult;
