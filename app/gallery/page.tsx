"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const galleryItems = [
  {
    id: 1,
    title: "Digital Transformation - TechStart Inc.",
    category: "Digital Transformation",
    image: "/consulting-project.jpg",
    description:
      "Complete digital overhaul resulting in 40% efficiency improvement and $2M cost savings.",
    results: [
      "40% efficiency increase",
      "$2M cost savings",
      "6-month implementation",
    ],
    client: "TechStart Inc.",
    year: "2024",
  },
  {
    id: 2,
    title: "Strategic Planning - Global Manufacturing",
    category: "Business Strategy",
    image: "/modern-office-meeting-room-with-professionals-disc.jpg",
    description:
      "Comprehensive strategic planning that led to successful market expansion into 3 new regions.",
    results: [
      "3 new market entries",
      "25% revenue growth",
      "Strategic roadmap delivered",
    ],
    client: "Global Manufacturing Corp",
    year: "2023",
  },
  {
    id: 3,
    title: "Team Development - Innovation Labs",
    category: "Organizational Development",
    image: "/business-executive-headshot.png",
    description:
      "Leadership development program that improved team performance and employee satisfaction.",
    results: [
      "90% employee satisfaction",
      "35% productivity increase",
      "Leadership pipeline established",
    ],
    client: "Innovation Labs",
    year: "2024",
  },
  {
    id: 4,
    title: "Process Optimization - Healthcare Systems",
    category: "Process Improvement",
    image: "/professional-headshot-of-business-manager.jpg",
    description:
      "Streamlined operations reducing patient wait times and improving care quality.",
    results: [
      "50% reduced wait times",
      "95% patient satisfaction",
      "Operational excellence achieved",
    ],
    client: "Regional Healthcare",
    year: "2023",
  },
  {
    id: 5,
    title: "Market Analysis - Retail Chain",
    category: "Market Research",
    image: "/business-owner-headshot.png",
    description:
      "Comprehensive market research leading to successful product launch and market positioning.",
    results: [
      "New product line launched",
      "15% market share gained",
      "ROI exceeded projections",
    ],
    client: "National Retail Chain",
    year: "2024",
  },
  {
    id: 6,
    title: "Change Management - Financial Services",
    category: "Change Management",
    image: "/images/hero-image.png",
    description:
      "Successful organizational change initiative during digital banking transformation.",
    results: [
      "Smooth transition achieved",
      "Zero downtime migration",
      "Employee adoption 98%",
    ],
    client: "Premier Financial",
    year: "2023",
  },
];

const categories = [
  "All",
  "Digital Transformation",
  "Business Strategy",
  "Organizational Development",
  "Process Improvement",
  "Market Research",
  "Change Management",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<
    (typeof galleryItems)[0] | null
  >(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        className="py-20 relative bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero-image.png)" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
            Project Gallery
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto text-pretty">
            Explore our successful consulting projects and the transformative
            results we've achieved for our clients
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={256}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      console.log("[v0] Image failed to load:", item.image);
                      e.currentTarget.src = "/consulting-project.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedItem(item)}
                          className="bg-white/90 text-black hover:bg-white"
                        >
                          👁️ View Details
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-blue-600/90 text-white">
                    {item.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-2 text-balance">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 text-pretty">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{item.client}</span>
                    <span>{item.year}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      {selectedItem && (
        <Dialog
          open={!!selectedItem}
          onOpenChange={() => setSelectedItem(null)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl text-balance">
                {selectedItem.title}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <img
                src={selectedItem.image || "/placeholder.svg"}
                alt={selectedItem.title}
                className="w-full h-64 object-cover rounded-lg"
              />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-primary">Client:</span>
                  <p className="text-muted-foreground">{selectedItem.client}</p>
                </div>
                <div>
                  <span className="font-semibold text-primary">Year:</span>
                  <p className="text-muted-foreground">{selectedItem.year}</p>
                </div>
              </div>

              <div>
                <Badge className="mb-3 bg-accent/10 text-accent border-accent/20">
                  {selectedItem.category}
                </Badge>
                <p className="text-muted-foreground text-pretty">
                  {selectedItem.description}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-3">
                  Key Results:
                </h4>
                <ul className="space-y-2">
                  {selectedItem.results.map((result, index) => (
                    <li
                      key={index}
                      className="flex items-center text-muted-foreground"
                    >
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {result}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-4">
                <Button asChild className="bg-accent hover:bg-accent/90">
                  <a href="/contact">🔗 Start Similar Project</a>
                </Button>
                <Button variant="outline" onClick={() => setSelectedItem(null)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* CTA Section */}
      <section
        className="py-20 text-white"
        style={{
          background:
            "linear-gradient(135deg, #1e40af 0%, #1d4ed8 50%, #1e3a8a 100%)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Join our portfolio of successful clients and let us help you achieve
            similar transformative results.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-6"
          >
            <a href="/contact">Start Your Project</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
