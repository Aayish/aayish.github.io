import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  Users,
  ClipboardList,
  Calendar,
  FileText,
  DollarSign,
  Activity,
  TestTube,
  BarChart3,
  Clock,
  Shield,
  Zap,
  HeadphonesIcon,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const features = [
    {
      icon: Users,
      title: "Patient Registration",
      description: "Efficient patient onboarding and records management system",
    },
    {
      icon: Clock,
      title: "Queue Management",
      description: "Smart queue system to reduce wait times and improve flow",
    },
    {
      icon: FileText,
      title: "E-Prescription",
      description: "Digital prescription management with drug interaction checks",
    },
    {
      icon: DollarSign,
      title: "Billing System",
      description: "Automated billing and payment processing solutions",
    },
    {
      icon: TestTube,
      title: "Diagnostic Tests",
      description: "Lab test ordering and tracking made simple",
    },
    {
      icon: BarChart3,
      title: "Reports & Analytics",
      description: "Comprehensive insights and customizable reports",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Fast & Efficient",
      description: "Streamline operations and reduce administrative overhead",
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "HIPAA compliant with enterprise-grade security",
    },
    {
      icon: Activity,
      title: "Real-time Updates",
      description: "Instant synchronization across all modules",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Dedicated support team always ready to help",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Healthcare IT Solutions Built for Modern Clinics
              </h1>
              <p className="text-lg sm:text-xl text-blue-100">
                Transform your healthcare practice with our comprehensive SaaS
                platform designed for Pakistan's healthcare industry. Manage patients, appointments, billing, and more from
                one unified system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  <Link to="/products">Explore Products</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  <Link to="/contact">Request Demo</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://www.xform.in/images/clinic11.jpg"
                alt="Healthcare software interface"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Complete Clinic Management Solution
            </h2>
            <p className="text-lg text-gray-600">
              Our comprehensive suite of modules covers every aspect of clinic
              operations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-gray-200 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Modules Showcase */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Specialized Modules for Every Need
            </h2>
            <p className="text-lg text-gray-600">
              Industry-specific solutions tailored for different medical
              specialties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Appointment Module */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwY2xpbmljfGVufDF8fHx8MTc3MTM5NTUyMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Appointment scheduling"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Appointment Module
                </h3>
                <p className="text-gray-600 mb-4">
                  Advanced scheduling system with automated reminders, online
                  booking, and calendar integration.
                </p>
                <Button asChild variant="link" className="p-0 text-blue-600">
                  <Link to="/products">Learn More →</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Dialysis Module */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630128295920-627fb9aff5a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFseXNpcyUyMG1lZGljYWwlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzcxMzk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dialysis treatment"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Dialysis Module
                </h3>
                <p className="text-gray-600 mb-4">
                  Specialized management for dialysis centers with treatment
                  tracking, machine scheduling, and patient monitoring.
                </p>
                <Button asChild variant="link" className="p-0 text-blue-600">
                  <Link to="/products">Learn More →</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Eye Specialist Module */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWUlMjBleGFtaW5hdGlvbiUyMG9wdG9tZXRyeXxlbnwxfHx8fDE3NzEzOTg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Eye examination"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4">
                  <ClipboardList className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Eye Specialist Module
                </h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive ophthalmology tools with visual acuity testing,
                  prescription management, and surgery tracking.
                </p>
                <Button asChild variant="link" className="p-0 text-blue-600">
                  <Link to="/products">Learn More →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose ShifaSystems?
            </h2>
            <p className="text-lg text-gray-600">
              Built by healthcare professionals, for healthcare professionals
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Transform Your Clinic?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of healthcare providers who trust ShifaSystems for
            their daily operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              <Link to="/contact">Schedule a Demo</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}