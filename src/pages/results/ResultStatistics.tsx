import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, TrendingUp, AlertTriangle, Download, Printer, BarChart3 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

const classWiseData = [
  { name: "Pre-Play", pass: 45, fail: 2 },
  { name: "Play", pass: 52, fail: 3 },
  { name: "Nursery", pass: 48, fail: 4 },
  { name: "KG", pass: 55, fail: 2 },
  { name: "One", pass: 60, fail: 5 },
  { name: "Two", pass: 58, fail: 3 },
  { name: "Three", pass: 52, fail: 4 },
  { name: "Four", pass: 48, fail: 6 },
  { name: "Five", pass: 45, fail: 5 },
  { name: "Six", pass: 42, fail: 3 },
  { name: "Seven", pass: 38, fail: 4 },
  { name: "Eight", pass: 35, fail: 2 },
];

const subjectWiseData = [
  { subject: "Bangla", avgMarks: 78 },
  { subject: "English", avgMarks: 72 },
  { subject: "Mathematics", avgMarks: 68 },
  { subject: "Science", avgMarks: 75 },
  { subject: "Social Science", avgMarks: 80 },
  { subject: "Religion", avgMarks: 85 },
  { subject: "ICT", avgMarks: 82 },
];

const termWiseData = [
  { name: "1st Term", avgGPA: 3.8 },
  { name: "2nd Term", avgGPA: 4.1 },
];

const gradeDistribution = [
  { name: "A+", value: 120, color: "hsl(142, 76%, 36%)" },
  { name: "A", value: 180, color: "hsl(142, 69%, 48%)" },
  { name: "A-", value: 150, color: "hsl(48, 96%, 53%)" },
  { name: "B", value: 90, color: "hsl(38, 92%, 50%)" },
  { name: "C", value: 45, color: "hsl(25, 95%, 53%)" },
  { name: "F", value: 15, color: "hsl(0, 84%, 60%)" },
];

const examPartData = [
  { name: "Monthly Test", value: 35, color: "hsl(217, 91%, 60%)" },
  { name: "Semester Test", value: 45, color: "hsl(142, 76%, 36%)" },
  { name: "Class Test", value: 20, color: "hsl(48, 96%, 53%)" },
];

const heatmapData = [
  { class: "Pre-Play", bangla: 82, english: 78, math: 75, science: 80 },
  { class: "Play", bangla: 80, english: 76, math: 72, science: 78 },
  { class: "Nursery", bangla: 78, english: 74, math: 70, science: 76 },
  { class: "KG", bangla: 76, english: 72, math: 68, science: 74 },
  { class: "One", bangla: 75, english: 70, math: 65, science: 72 },
  { class: "Two", bangla: 74, english: 68, math: 64, science: 70 },
  { class: "Three", bangla: 72, english: 66, math: 62, science: 68 },
  { class: "Four", bangla: 70, english: 64, math: 60, science: 66 },
  { class: "Five", bangla: 68, english: 62, math: 58, science: 64 },
];

const getHeatColor = (value: number) => {
  if (value >= 80) return "bg-forest/80 text-primary-foreground";
  if (value >= 70) return "bg-forest/60 text-primary-foreground";
  if (value >= 60) return "bg-secondary/80 text-secondary-foreground";
  if (value >= 50) return "bg-secondary/50 text-foreground";
  return "bg-destructive/60 text-primary-foreground";
};

const ResultStatistics = () => {
  const [session, setSession] = useState("2025");
  const [shift, setShift] = useState("Morning Shift");
  const [term, setTerm] = useState("");
  const [examPart, setExamPart] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-muted/50 py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BarChart3 className="w-10 h-10 text-primary" />
              <h1 className="text-4xl font-display font-bold text-primary">Academic Result Statistics</h1>
            </div>
            <p className="text-muted-foreground text-lg">Performance overview by class, term, and assessment</p>
          </div>

          {/* Filters */}
          <Card className="max-w-5xl mx-auto shadow-card border-none mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Select value={session} onValueChange={setSession}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Session" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2026">2026</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={shift} onValueChange={setShift}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Shift" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Morning Shift">Morning Shift</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={term} onValueChange={setTerm}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Term" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="1st Term">1st Term</SelectItem>
                    <SelectItem value="2nd Term">2nd Term</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={examPart} onValueChange={setExamPart}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Exam Part" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Monthly Test">Monthly Test</SelectItem>
                    <SelectItem value="Semester Test">Semester Test</SelectItem>
                    <SelectItem value="Class Test">Class Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" size="sm" className="gap-2">
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="shadow-card border-none bg-gradient-to-br from-primary/10 to-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold text-primary">600</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-none bg-gradient-to-br from-forest/10 to-forest/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-forest/20 flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-forest" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pass Percentage</p>
                    <p className="text-3xl font-bold text-forest">97.5%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-none bg-gradient-to-br from-secondary/30 to-secondary/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary/40 flex items-center justify-center">
                    <TrendingUp className="w-7 h-7 text-gold-dark" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Average GPA</p>
                    <p className="text-3xl font-bold text-gold-dark">4.25</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-none bg-gradient-to-br from-destructive/10 to-destructive/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-destructive/20 flex items-center justify-center">
                    <AlertTriangle className="w-7 h-7 text-destructive" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Fail Count</p>
                    <p className="text-3xl font-bold text-destructive">15</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Class-wise Pass vs Fail */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Class-wise Pass vs Fail</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classWiseData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                      <Legend />
                      <Bar dataKey="pass" fill="hsl(142, 76%, 36%)" name="Pass" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="fail" fill="hsl(0, 84%, 60%)" name="Fail" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Subject-wise Average Marks */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Subject-wise Average Marks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={subjectWiseData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="subject" tick={{ fontSize: 11 }} width={80} />
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                      <Bar dataKey="avgMarks" fill="url(#colorGradient)" name="Avg Marks" radius={[0, 4, 4, 0]} label={{ position: 'right', fontSize: 11 }} />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
                          <stop offset="100%" stopColor="hsl(142, 76%, 36%)" />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Term-wise Performance Trend */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Term-wise Performance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={termWiseData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                      <Line 
                        type="monotone" 
                        dataKey="avgGPA" 
                        stroke="hsl(142, 76%, 36%)" 
                        strokeWidth={3}
                        dot={{ r: 8, fill: "hsl(142, 76%, 36%)" }}
                        name="Average GPA"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Grade Distribution - Doughnut */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                        labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
                      >
                        {gradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-sm font-medium text-muted-foreground">Grade Overview</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exam Part Distribution - Pie */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Exam Part Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={examPartData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                        labelLine={{ stroke: "hsl(var(--muted-foreground))" }}
                      >
                        {examPartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Heatmap Table */}
            <Card className="shadow-card border-none">
              <CardHeader>
                <CardTitle className="text-lg">Class vs Subject Performance Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-3 px-4 text-left font-semibold">Class</th>
                        <th className="py-3 px-4 text-center font-semibold">Bangla</th>
                        <th className="py-3 px-4 text-center font-semibold">English</th>
                        <th className="py-3 px-4 text-center font-semibold">Math</th>
                        <th className="py-3 px-4 text-center font-semibold">Science</th>
                      </tr>
                    </thead>
                    <tbody>
                      {heatmapData.map((row) => (
                        <tr key={row.class} className="border-b border-border/50">
                          <td className="py-2 px-4 font-medium">{row.class}</td>
                          <td className={`py-2 px-4 text-center rounded ${getHeatColor(row.bangla)}`}>{row.bangla}</td>
                          <td className={`py-2 px-4 text-center rounded ${getHeatColor(row.english)}`}>{row.english}</td>
                          <td className={`py-2 px-4 text-center rounded ${getHeatColor(row.math)}`}>{row.math}</td>
                          <td className={`py-2 px-4 text-center rounded ${getHeatColor(row.science)}`}>{row.science}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center gap-4 mt-4 text-xs">
                  <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-forest/80"></span> 80+</span>
                  <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-forest/60"></span> 70-79</span>
                  <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-secondary/80"></span> 60-69</span>
                  <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-secondary/50"></span> 50-59</span>
                  <span className="flex items-center gap-1"><span className="w-4 h-4 rounded bg-destructive/60"></span> &lt;50</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ResultStatistics;
