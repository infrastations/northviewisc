import { useEffect } from "react";
import { Bell, Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { allNotices } from "@/data/newsEventsData";

const Notices = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-8">
            <Link to="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 w-4 h-4" />
                হোমে ফিরে যান
              </Button>
            </Link>
          </div>

          {/* Intro Card with Red Theme */}
          <Card className="mb-10 border-none overflow-hidden shadow-elevated">
            <CardHeader className="bg-gradient-to-r from-destructive to-destructive/80 py-8">
              <CardTitle className="flex items-center gap-4 text-destructive-foreground text-2xl md:text-3xl">
                <div className="w-14 h-14 bg-destructive-foreground/20 rounded-xl flex items-center justify-center">
                  <Bell className="w-7 h-7" />
                </div>
                নোটিশ বোর্ড
              </CardTitle>
              <p className="text-destructive-foreground/80 mt-2 text-lg">
                বিদ্যালয় প্রশাসনের গুরুত্বপূর্ণ বিজ্ঞপ্তি এবং আপডেটসমূহ
              </p>
            </CardHeader>
          </Card>

          {/* Notices Table */}
          <Card className="border-none shadow-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-destructive/10 hover:bg-destructive/10">
                      <TableHead className="text-destructive font-semibold w-16">ক্রমিক</TableHead>
                      <TableHead className="text-destructive font-semibold">শিরোনাম</TableHead>
                      <TableHead className="text-destructive font-semibold hidden md:table-cell">বিবরণ</TableHead>
                      <TableHead className="text-destructive font-semibold w-40">তারিখ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allNotices.map((notice, index) => (
                      <TableRow key={notice.id} className="hover:bg-destructive/5 transition-colors">
                        <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                        <TableCell className="font-semibold text-foreground">{notice.title}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">{notice.description}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {notice.date}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Notices;
