import { Card, CardContent } from "../components/ui/card";
import {
  Target,
  Eye,
  Award,
  Users,
  TrendingUp,
  Shield,
  Heart,
  Lightbulb,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Patient-Centric",
      description:
        "Every feature we build is designed to improve patient care and outcomes",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Continuously evolving our platform with the latest healthcare technology",
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      description:
        "Maintaining the highest standards of data protection and compliance",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Working closely with healthcare professionals to understand their needs",
    },
  ];

  const stats = [
    { value: "500+", label: "Healthcare Facilities" },
    { value: "50K+", label: "Daily Active Users" },
    { value: "2M+", label: "Patients Managed" },
    { value: "99.9%", label: "System Uptime" },
  ];

  const team = [
    {
      role: "Healthcare Experts",
      description:
        "Former doctors and healthcare administrators who understand the challenges",
    },
    {
      role: "Software Engineers",
      description:
        "Experienced developers building scalable and reliable solutions",
    },
    {
      role: "UX Designers",
      description:
        "Creating intuitive interfaces that require minimal training",
    },
    {
      role: "Support Specialists",
      description: "Dedicated team ensuring smooth operations 24/7",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              About ShifaSystems
            </h1>
            <p className="text-xl text-blue-100">
              Empowering healthcare providers with innovative technology to
              deliver exceptional patient care
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770221797869-81e508282ac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVhbSUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzcxMzM5NTMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Healthcare team collaboration"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Our Mission
                  </h2>
                </div>
                <p className="text-lg text-gray-600">
                  To transform healthcare delivery in Pakistan by providing cutting-edge SaaS
                  solutions that streamline clinic operations, reduce
                  administrative burden, and enable healthcare providers to focus
                  on what matters most - patient care.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Our Vision
                  </h2>
                </div>
                <p className="text-lg text-gray-600">
                  To become the leading healthcare IT platform globally,
                  empowering every clinic and hospital with accessible,
                  affordable, and intelligent software that improves patient
                  outcomes and operational efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-lg text-gray-600">
              Trusted by healthcare providers worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-gray-200 hover:shadow-lg transition-shadow text-center"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Our Story
              </h2>
            </div>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                ShifaSystems was founded by a team of healthcare professionals
                and software engineers who witnessed firsthand the challenges
                faced by clinics and hospitals in managing daily operations.
              </p>
              <p>
                Frustrated with outdated, complex, and expensive legacy systems,
                we set out to build a modern, user-friendly, and affordable SaaS
                platform that would truly serve the needs of healthcare
                providers.
              </p>
              <p>
                Starting with a simple clinic management system, we've grown into
                a comprehensive healthcare IT platform, continuously evolving
                based on feedback from our users - the doctors, nurses, and
                administrators who use our software every day.
              </p>
              <p>
                Today, ShifaSystems powers hundreds of healthcare facilities,
                helping them deliver better patient care while reducing
                administrative overhead and operational costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Our Team
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A diverse group of experts passionate about healthcare innovation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                  {member.role}
                </h3>
                <p className="text-sm text-gray-600 text-center">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Built on Modern Technology
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our platform is built using the latest cloud technologies,
              ensuring scalability, reliability, and security. We follow
              industry best practices and comply with international healthcare
              data standards including HIPAA and GDPR.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Cloud-Native</h3>
                <p className="text-sm text-blue-100">
                  Built for scale and availability
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <h3 className="font-semibold mb-2">HIPAA Compliant</h3>
                <p className="text-sm text-blue-100">
                  Enterprise-grade security
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Mobile-First</h3>
                <p className="text-sm text-blue-100">
                  Access anywhere, anytime
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}