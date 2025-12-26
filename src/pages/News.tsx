import { Newspaper, Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { allNews } from "@/data/newsEventsData";

const News = () => {
  return (
    <Layout>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-8">
            <Link to="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Intro Card with Gold Theme */}
          <Card className="mb-10 border-none overflow-hidden shadow-elevated">
            <CardHeader className="bg-gradient-to-r from-secondary to-gold-dark py-8">
              <CardTitle className="flex items-center gap-4 text-secondary-foreground text-2xl md:text-3xl">
                <div className="w-14 h-14 bg-secondary-foreground/20 rounded-xl flex items-center justify-center">
                  <Newspaper className="w-7 h-7" />
                </div>
                Latest News
              </CardTitle>
              <p className="text-secondary-foreground/80 mt-2 text-lg">
                Stay updated with the latest happenings and achievements at our school
              </p>
            </CardHeader>
          </Card>

          {/* News Table */}
          <Card className="border-none shadow-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/20 hover:bg-secondary/20">
                      <TableHead className="text-gold-dark font-semibold w-16">#</TableHead>
                      <TableHead className="text-gold-dark font-semibold">Headline</TableHead>
                      <TableHead className="text-gold-dark font-semibold hidden md:table-cell">Summary</TableHead>
                      <TableHead className="text-gold-dark font-semibold w-40">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allNews.map((item, index) => (
                      <TableRow key={item.id} className="hover:bg-secondary/10 transition-colors">
                        <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                        <TableCell className="font-semibold text-foreground">{item.headline}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">{item.summary}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {item.date}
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

export default News;
