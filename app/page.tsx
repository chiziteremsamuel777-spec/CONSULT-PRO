import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/modern-office-meeting-room-with-professionals-disc.jpg"
            alt="Professional consulting meeting"
            className="w-full h-full object-cover opacity-20"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(15, 23, 42, 0.7) 0%, rgba(30, 64, 175, 0.5) 100%)",
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge
              variant="secondary"
              className="mb-6 border-white/30"
              style={{
                backgroundColor: "rgba(30, 64, 175, 0.8)",
                color: "white",
              }}
            >
              Trusted by 500+ Companies
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
              Transform Your Business with
              <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                {" "}
                Expert Consulting
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty max-w-3xl mx-auto">
              We help businesses unlock their potential through strategic
              consulting, digital transformation, and innovative solutions that
              drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6"
                style={{
                  backgroundColor: "white",
                  color: "#1e40af",
                }}
              >
                <Link href="/booking">Book Free Consultation →</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-blue-600 bg-white/10"
              >
                <Link href="/services">View Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-muted-foreground">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50M+</div>
              <div className="text-muted-foreground">Revenue Generated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
              Our Consulting Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comprehensive solutions tailored to your business needs and growth
              objectives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 border-border hover:border-blue-600/50">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
                  <span className="text-2xl">📈</span>
                </div>
                <CardTitle className="text-xl">Business Strategy</CardTitle>
                <CardDescription>
                  Develop comprehensive strategies that align with your vision
                  and drive sustainable growth.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Market Analysis & Research
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Competitive Intelligence
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Strategic Planning
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-border hover:border-blue-600/50">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
                  <span className="text-2xl">🎯</span>
                </div>
                <CardTitle className="text-xl">
                  Digital Transformation
                </CardTitle>
                <CardDescription>
                  Modernize your operations with cutting-edge technology and
                  digital solutions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Process Automation
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Technology Integration
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Digital Workflows
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-border hover:border-blue-600/50">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
                  <span className="text-2xl">👥</span>
                </div>
                <CardTitle className="text-xl">
                  Organizational Development
                </CardTitle>
                <CardDescription>
                  Build high-performing teams and optimize organizational
                  structure for success.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Team Building
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Leadership Development
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Culture Transformation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 text-balance">
                Why Choose ConsultPro?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                We combine deep industry expertise with innovative approaches to
                deliver measurable results that transform your business.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600">🏆</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">
                      Proven Track Record
                    </h3>
                    <p className="text-muted-foreground">
                      15+ years of delivering successful outcomes across diverse
                      industries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600">👥</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">
                      Expert Team
                    </h3>
                    <p className="text-muted-foreground">
                      Certified consultants with specialized knowledge in your
                      industry.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600">🎯</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">
                      Results-Driven
                    </h3>
                    <p className="text-muted-foreground">
                      Focus on measurable outcomes that directly impact your
                      bottom line.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/hero-image.png"
                alt="Professional consulting team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Don't just take our word for it - hear from the businesses we've
              helped transform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <span className="text-blue-600">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "ConsultPro transformed our entire business strategy. Their
                  insights helped us increase revenue by 40% in just 6 months."
                </p>
                <div className="flex items-center">
                  <img
                    src="/business-executive-headshot.png"
                    alt="Client testimonial"
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="font-semibold text-primary">
                      Sarah Johnson
                    </div>
                    <div className="text-sm text-muted-foreground">
                      CEO, TechStart Inc.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <span className="text-blue-600">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "The digital transformation project exceeded our expectations.
                  Our efficiency improved dramatically."
                </p>
                <div className="flex items-center">
                  <img
                    src="/professional-headshot-of-business-manager.jpg"
                    alt="Client testimonial"
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="font-semibold text-primary">
                      Michael Chen
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Operations Director, Global Corp
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <span className="text-blue-600">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "Professional, knowledgeable, and results-oriented. ConsultPro
                  is our go-to partner for strategic initiatives."
                </p>
                <div className="flex items-center">
                  <img
                    src="/business-owner-headshot.png"
                    alt="Client testimonial"
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="font-semibold text-primary">
                      Emily Rodriguez
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Founder, Innovation Labs
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, #1e40af 0%, #1d4ed8 50%, #1e3a8a 100%)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Schedule a free consultation today and discover how we can help you
            achieve your business goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6"
              style={{
                backgroundColor: "white",
                color: "#1e40af",
              }}
            >
              <Link href="/booking">Book Free Consultation →</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 bg-transparent"
              style={{
                backgroundColor: "#1e3a8a",
                borderColor: "#1e40af",
                color: "white",
              }}
            >
              <Link
                href="/contact"
                style={{ color: "white", textDecoration: "none" }}
              >
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
