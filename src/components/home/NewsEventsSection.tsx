import { Link } from "react-router-dom";
import { Bell, Calendar, Newspaper, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const notices = [
  {
    id: 1,
    title: "Important: Parent-Teacher Meeting Schedule",
    description: "All parents are requested to attend the scheduled meeting to discuss academic progress.",
    date: "December 20, 2025",
    isNew: true,
  },
  {
    id: 2,
    title: "Winter Vacation Announcement",
    description: "School will remain closed for winter vacation from December 25 to January 5.",
    date: "December 15, 2025",
    isNew: true,
  },
  {
    id: 3,
    title: "Annual Sports Day Registration Open",
    description: "Register your children for various sports events. Last date: December 28.",
    date: "December 10, 2025",
    isNew: false,
  },
];

const events = [
  {
    id: 1,
    title: "Annual Cultural Program Rehearsals",
    description: "Final rehearsals for the annual cultural program. All participants must attend.",
    date: "December 28, 2025",
    isUpcoming: true,
  },
  {
    id: 2,
    title: "Science Fair 2024 Planning Meeting",
    description: "Planning session for the upcoming science fair. Teachers and coordinators required.",
    date: "January 5, 2026",
    isUpcoming: false,
  },
  {
    id: 3,
    title: "National Victory Day, 2025",
    description: "Celebration of Victory Day with special programs and flag hoisting ceremony.",
    date: "December 16, 2025",
    isUpcoming: false,
  },
];

const news = [
  {
    id: 1,
    headline: "Northview Students Excel in National Math Olympiad",
    summary: "Our students secured top positions in the National Mathematics Olympiad 2023.",
    date: "December 22, 2023",
  },
  {
    id: 2,
    headline: "New Library Inaugurated with Modern Facilities",
    summary: "State-of-the-art library with digital resources and reading zones now open.",
    date: "December 18, 2023",
  },
  {
    id: 3,
    headline: "Community Outreach Program Successful",
    summary: "Students participated in community service activities benefiting local residents.",
    date: "December 12, 2023",
  },
];

const NewsEventsSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Stay Updated</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2 mb-4">
            News, Events & Notices
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Notice Board */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-primary rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-primary-foreground">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
                Notice Board
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {notices.map((notice) => (
                  <div key={notice.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {notice.title}
                      </h4>
                      {notice.isNew && (
                        <Badge className="bg-destructive text-destructive-foreground text-xs shrink-0">New</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{notice.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {notice.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/10 group">
                  View All Notices
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Latest Events */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-forest rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-primary-foreground">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                Latest Events
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {events.map((event) => (
                  <div key={event.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-foreground group-hover:text-forest transition-colors line-clamp-2">
                        {event.title}
                      </h4>
                      {event.isUpcoming && (
                        <Badge className="bg-secondary text-secondary-foreground text-xs shrink-0">Very Soon</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{event.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {event.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Button variant="ghost" className="w-full text-forest hover:text-forest hover:bg-forest/10 group">
                  View All Events
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Latest News */}
          <Card className="bg-card border-none shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader className="bg-secondary rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-secondary-foreground">
                <div className="w-10 h-10 bg-secondary-foreground/20 rounded-lg flex items-center justify-center">
                  <Newspaper className="w-5 h-5" />
                </div>
                Latest News
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {news.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <h4 className="font-semibold text-foreground group-hover:text-secondary transition-colors line-clamp-2 mb-2">
                      {item.headline}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{item.summary}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {item.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Button variant="ghost" className="w-full text-gold-dark hover:text-gold-dark hover:bg-secondary/20 group">
                  View All News
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;
