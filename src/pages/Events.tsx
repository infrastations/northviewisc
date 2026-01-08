import { useEffect } from "react";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { allEvents } from "@/data/newsEventsData";

const Events = () => {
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

          {/* Intro Card with Blue Theme */}
          <Card className="mb-10 border-none overflow-hidden shadow-elevated">
            <CardHeader className="bg-gradient-to-r from-forest to-forest/80 py-8">
              <CardTitle className="flex items-center gap-4 text-primary-foreground text-2xl md:text-3xl">
                <div className="w-14 h-14 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-7 h-7" />
                </div>
                সর্বশেষ ইভেন্ট
              </CardTitle>
              <p className="text-primary-foreground/80 mt-2 text-lg">
                আমাদের বিদ্যালয় সম্প্রদায়ের আয়োজিত আসন্ন এবং অতীত অনুষ্ঠানসমূহ
              </p>
            </CardHeader>
          </Card>

          {/* Events Table */}
          <Card className="border-none shadow-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-forest/10 hover:bg-forest/10">
                      <TableHead className="text-forest font-semibold w-16">ক্রমিক</TableHead>
                      <TableHead className="text-forest font-semibold">ইভেন্ট শিরোনাম</TableHead>
                      <TableHead className="text-forest font-semibold hidden md:table-cell">বিবরণ</TableHead>
                      <TableHead className="text-forest font-semibold w-40">তারিখ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allEvents.map((event, index) => (
                      <TableRow key={event.id} className="hover:bg-forest/5 transition-colors">
                        <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                        <TableCell className="font-semibold text-foreground">{event.title}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">{event.description}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {event.date}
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

export default Events;
