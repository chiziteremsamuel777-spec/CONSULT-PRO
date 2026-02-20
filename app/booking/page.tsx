"use client";

import type React from "react";

import { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Calendar,
  Clock,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const consultationTypes = [
  {
    id: "strategy",
    name: "Business Strategy Consultation",
    duration: "60 minutes",
    price: "Free",
    description: "Discuss your business goals and strategic challenges",
  },
  {
    id: "digital",
    name: "Digital Transformation Assessment",
    duration: "90 minutes",
    price: "Free",
    description: "Evaluate your current digital capabilities and opportunities",
  },
  {
    id: "organizational",
    name: "Organizational Development Review",
    duration: "60 minutes",
    price: "Free",
    description: "Assess team dynamics and organizational structure",
  },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const { toast } = useToast();

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      // Skip weekends
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date);
      }
    }
    return dates;
  };

  const availableDates = generateDates();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsBooked(true);
    toast({
      title: "Consultation booked successfully!",
      description: "You'll receive a confirmation email shortly.",
    });
  };

  if (isBooked) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-[80vh]">
          <Card className="max-w-lg mx-auto text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-primary mb-2">
                Consultation Booked!
              </h2>
              <p className="text-muted-foreground mb-4">
                Your consultation has been successfully scheduled for{" "}
                <span className="font-semibold">{selectedDate}</span> at{" "}
                <span className="font-semibold">{selectedTime}</span>.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                You'll receive a confirmation email with meeting details and a
                calendar invite.
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => {
                    setIsBooked(false);
                    setStep(1);
                    setSelectedType("");
                    setSelectedDate("");
                    setSelectedTime("");
                  }}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Book Another Consultation
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="w-full bg-transparent"
                >
                  <a href="/">Return to Homepage</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        className="py-20 relative"
        style={{
          backgroundImage: "url(/images/hero-image.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
            Book Your Free Consultation
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto text-pretty">
            Schedule a complimentary consultation to discuss your business needs
            and explore how we can help you succeed.
          </p>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= 1 ? "bg-accent text-white" : "bg-muted text-primary"
                }`}
              >
                1
              </div>
              <div
                className={`w-16 h-1 ${step >= 2 ? "bg-accent" : "bg-muted"}`}
              ></div>
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= 2 ? "bg-accent text-white" : "bg-muted text-primary"
                }`}
              >
                2
              </div>
              <div
                className={`w-16 h-1 ${step >= 3 ? "bg-accent" : "bg-muted"}`}
              ></div>
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= 3 ? "bg-accent text-white" : "bg-muted text-primary"
                }`}
              >
                3
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Step 1: Select Consultation Type */}
            {step === 1 && (
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">
                    Choose Your Consultation Type
                  </CardTitle>
                  <CardDescription>
                    Select the type of consultation that best fits your needs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {consultationTypes.map((type) => (
                      <Card
                        key={type.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedType === type.id
                            ? "ring-2 ring-accent border-accent"
                            : ""
                        }`}
                        onClick={() => setSelectedType(type.id)}
                      >
                        <CardContent className="p-6">
                          <div className="text-center space-y-4">
                            <h3 className="font-semibold text-primary text-balance">
                              {type.name}
                            </h3>
                            <div className="space-y-2">
                              <Badge
                                variant="secondary"
                                className="bg-accent/10 text-accent"
                              >
                                {type.price}
                              </Badge>
                              <div className="flex items-center justify-center text-sm text-muted-foreground">
                                <Clock className="h-4 w-4 mr-1" />
                                {type.duration}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground text-pretty">
                              {type.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div className="flex justify-end mt-8">
                    <Button
                      onClick={() => setStep(2)}
                      disabled={!selectedType}
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Next: Select Date & Time
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && (
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Select Date & Time</CardTitle>
                  <CardDescription>
                    Choose your preferred date and time for the consultation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Date Selection */}
                    <div>
                      <h3 className="font-semibold text-primary mb-4 flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        Available Dates
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {availableDates.map((date) => {
                          const dateString = date.toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          });
                          return (
                            <Button
                              key={date.toISOString()}
                              variant={
                                selectedDate === dateString
                                  ? "default"
                                  : "outline"
                              }
                              onClick={() => setSelectedDate(dateString)}
                              className={`h-auto py-3 ${
                                selectedDate === dateString
                                  ? "bg-accent hover:bg-accent/90"
                                  : ""
                              }`}
                            >
                              <div className="text-center">
                                <div className="font-semibold">
                                  {date.getDate()}
                                </div>
                                <div className="text-xs">
                                  {date.toLocaleDateString("en-US", {
                                    weekday: "short",
                                    month: "short",
                                  })}
                                </div>
                              </div>
                            </Button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Selection */}
                    <div>
                      <h3 className="font-semibold text-primary mb-4 flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        Available Times
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={
                              selectedTime === time ? "default" : "outline"
                            }
                            onClick={() => setSelectedTime(time)}
                            disabled={!selectedDate}
                            className={
                              selectedTime === time
                                ? "bg-accent hover:bg-accent/90"
                                : ""
                            }
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={!selectedDate || !selectedTime}
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Next: Your Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Contact Details */}
            {step === 3 && (
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Your Details</CardTitle>
                  <CardDescription>
                    Please provide your contact information to complete the
                    booking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" name="firstName" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" name="lastName" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" name="phone" type="tel" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input id="company" name="company" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role">Your Role</Label>
                      <Select name="role">
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ceo">CEO/Founder</SelectItem>
                          <SelectItem value="cto">CTO</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="director">Director</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="goals">
                        What would you like to discuss? *
                      </Label>
                      <Textarea
                        id="goals"
                        name="goals"
                        placeholder="Briefly describe your business goals and challenges..."
                        className="min-h-[100px]"
                        required
                      />
                    </div>

                    {/* Booking Summary */}
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-primary mb-3">
                          Booking Summary
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Consultation Type:</span>
                            <span className="font-medium">
                              {
                                consultationTypes.find(
                                  (t) => t.id === selectedType
                                )?.name
                              }
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Date:</span>
                            <span className="font-medium">{selectedDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Time:</span>
                            <span className="font-medium">{selectedTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span className="font-medium">
                              {
                                consultationTypes.find(
                                  (t) => t.id === selectedType
                                )?.duration
                              }
                            </span>
                          </div>
                          <div className="flex justify-between font-semibold text-accent">
                            <span>Price:</span>
                            <span>Free</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setStep(2)}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Booking...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Confirm Booking
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
