import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, User, MapPin, Users } from "lucide-react";

const ApplyNow = () => {
  const { toast } = useToast();
  const [sameAddress, setSameAddress] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We will contact you soon regarding your admission.",
    });
  };

  const handleReset = () => {
    (document.getElementById("admission-form") as HTMLFormElement)?.reset();
    setSameAddress(false);
  };

  return (
    <Layout>
      <section className="gradient-maroon py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-2">
            Student Admission
          </h1>
          <p className="text-primary-foreground/80">ভর্তি আবেদন ফরম</p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <form id="admission-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Academic Information */}
            <Card className="shadow-card border-none">
              <CardHeader className="bg-primary/5 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-primary">
                  <GraduationCap className="w-5 h-5" /> Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Session *</Label><Select><SelectTrigger><SelectValue placeholder="Select Session" /></SelectTrigger><SelectContent><SelectItem value="2025">2025</SelectItem><SelectItem value="2026">2026</SelectItem></SelectContent></Select></div>
                <div><Label>Shift *</Label><Select><SelectTrigger><SelectValue placeholder="Select Shift" /></SelectTrigger><SelectContent><SelectItem value="morning">Morning</SelectItem><SelectItem value="day">Day</SelectItem></SelectContent></Select></div>
                <div><Label>Class *</Label><Select><SelectTrigger><SelectValue placeholder="Select Class" /></SelectTrigger><SelectContent><SelectItem value="play">Pre Play</SelectItem><SelectItem value="nursery">Nursery</SelectItem><SelectItem value="1">Class 1</SelectItem><SelectItem value="2">Class 2</SelectItem><SelectItem value="3">Class 3</SelectItem><SelectItem value="4">Class 4</SelectItem><SelectItem value="5">Class 5</SelectItem><SelectItem value="6">Class 6</SelectItem><SelectItem value="7">Class 7</SelectItem><SelectItem value="8">Class 8</SelectItem><SelectItem value="9">Class 9</SelectItem><SelectItem value="10">Class 10</SelectItem></SelectContent></Select></div>
                <div><Label>Section *</Label><Select><SelectTrigger><SelectValue placeholder="Select Section" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem><SelectItem value="b">B</SelectItem></SelectContent></Select></div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="shadow-card border-none">
              <CardHeader className="bg-primary/5 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-primary">
                  <User className="w-5 h-5" /> Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Name (English) *</Label><Input placeholder="Full name in English" required /></div>
                <div><Label>Gender *</Label><Select><SelectTrigger><SelectValue placeholder="Select Gender" /></SelectTrigger><SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent></Select></div>
                <div><Label>Name (Bengali)</Label><Input placeholder="বাংলায় নাম" /></div>
                <div><Label>Blood Group *</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="a+">A+</SelectItem><SelectItem value="a-">A-</SelectItem><SelectItem value="b+">B+</SelectItem><SelectItem value="b-">B-</SelectItem><SelectItem value="o+">O+</SelectItem><SelectItem value="o-">O-</SelectItem><SelectItem value="ab+">AB+</SelectItem><SelectItem value="ab-">AB-</SelectItem></SelectContent></Select></div>
                <div><Label>Date of Birth *</Label><Input type="date" required /></div>
                <div><Label>Religion *</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="islam">Islam</SelectItem><SelectItem value="hinduism">Hinduism</SelectItem><SelectItem value="christianity">Christianity</SelectItem><SelectItem value="buddhism">Buddhism</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent></Select></div>
                <div><Label>Birth Registration No</Label><Input placeholder="Birth registration number" /></div>
                <div><Label>Nationality *</Label><Input defaultValue="Bangladeshi" /></div>
                <div><Label>Email</Label><Input type="email" placeholder="Email address" /></div>
                <div><Label>Mobile</Label><Input placeholder="Mobile number" /></div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="shadow-card border-none">
              <CardHeader className="bg-primary/5 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-primary">
                  <MapPin className="w-5 h-5" /> Address
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Present Address *</Label><Textarea placeholder="Present address" required /></div>
                <div><Label>Permanent Address *</Label><Textarea placeholder="Permanent address" disabled={sameAddress} /></div>
                <div className="md:col-span-2 flex items-center gap-2">
                  <Checkbox id="same" checked={sameAddress} onCheckedChange={(c) => setSameAddress(!!c)} />
                  <Label htmlFor="same" className="cursor-pointer">Same as Present Address</Label>
                </div>
              </CardContent>
            </Card>

            {/* Guardian Information */}
            <Card className="shadow-card border-none">
              <CardHeader className="bg-primary/5 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-primary">
                  <Users className="w-5 h-5" /> Guardian Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Father's Name *</Label><Input placeholder="Father's name" required /></div>
                <div><Label>Mother's Name *</Label><Input placeholder="Mother's name" required /></div>
                <div><Label>Father's NID</Label><Input placeholder="NID number" /></div>
                <div><Label>Mother's NID</Label><Input placeholder="NID number" /></div>
                <div><Label>Father's Profession</Label><Input placeholder="Profession" /></div>
                <div><Label>Mother's Profession</Label><Input placeholder="Profession" /></div>
                <div><Label>Father's Phone</Label><Input placeholder="Phone number" /></div>
                <div><Label>Guardian's Name *</Label><Input placeholder="Guardian name" required /></div>
                <div><Label>Guardian's Phone *</Label><Input placeholder="Phone number" required /></div>
                <div><Label>Yearly Income</Label><Input placeholder="Annual income" /></div>
              </CardContent>
            </Card>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button type="submit" size="lg" className="bg-forest hover:bg-forest-light text-primary-foreground px-12">
                Register
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={handleReset} className="px-12">
                Reset
              </Button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default ApplyNow;
