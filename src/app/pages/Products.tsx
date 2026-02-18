import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Users,
  Clock,
  FileText,
  DollarSign,
  TestTube,
  BarChart3,
  Calendar,
  Activity,
  Eye,
  Pill,
  Stethoscope,
  ClipboardCheck,
  CreditCard,
  FileBarChart,
  BellRing,
  Clipboard,
} from "lucide-react";

export default function Products() {
  const coreModules = [
    {
      icon: Users,
      title: "Patient Registration",
      description:
        "Comprehensive patient information management with photo capture, demographic details, medical history, and insurance information. Smart duplicate detection and quick search capabilities.",
      features: [
        "Digital patient records",
        "Photo ID capture",
        "Insurance verification",
        "Family member linking",
        "Quick search & filters",
      ],
      color: "blue",
    },
    {
      icon: Clock,
      title: "Queue Management",
      description:
        "Real-time queue management system that optimizes patient flow, reduces wait times, and improves overall clinic efficiency with digital displays and automated notifications.",
      features: [
        "Digital queue display",
        "Priority management",
        "Wait time estimates",
        "SMS notifications",
        "Multi-counter support",
      ],
      color: "green",
    },
    {
      icon: FileText,
      title: "E-Prescription",
      description:
        "Advanced prescription management with drug interaction checking, favorite medication lists, and electronic prescription delivery to pharmacies.",
      features: [
        "Drug database integration",
        "Interaction warnings",
        "Prescription templates",
        "Pharmacy integration",
        "Dosage calculator",
      ],
      color: "purple",
    },
    {
      icon: DollarSign,
      title: "Billing System",
      description:
        "Automated billing and invoicing with multiple payment methods, insurance claims processing, and comprehensive financial reporting.",
      features: [
        "Multi-payment methods",
        "Insurance claims",
        "Invoice generation",
        "Payment tracking",
        "Financial reports",
      ],
      color: "yellow",
    },
    {
      icon: TestTube,
      title: "Diagnostic Tests",
      description:
        "Streamlined lab test ordering, tracking, and result management with integration to diagnostic equipment and external labs.",
      features: [
        "Test catalog management",
        "Sample tracking",
        "Equipment integration",
        "Result interpretation",
        "Quality control",
      ],
      color: "red",
    },
    {
      icon: BarChart3,
      title: "Results & Reports",
      description:
        "Comprehensive reporting and analytics dashboard with customizable reports, data visualization, and export capabilities for informed decision-making.",
      features: [
        "Custom report builder",
        "Data visualization",
        "Export to PDF/Excel",
        "Scheduled reports",
        "Performance metrics",
      ],
      color: "indigo",
    },
  ];

  const specializedModules = [
    {
      icon: Calendar,
      title: "Appointment Module",
      description:
        "Complete appointment scheduling solution with online booking, automated reminders, calendar sync, and resource management for optimal clinic scheduling.",
      features: [
        "Online booking portal",
        "SMS/Email reminders",
        "Calendar integration",
        "Resource scheduling",
        "Waiting list management",
        "Recurring appointments",
      ],
      color: "teal",
    },
    {
      icon: Activity,
      title: "Dialysis Module",
      description:
        "Specialized module for dialysis centers managing patient sessions, machine scheduling, treatment parameters, and comprehensive patient monitoring.",
      features: [
        "Treatment scheduling",
        "Machine management",
        "Vital signs tracking",
        "Access site monitoring",
        "Lab result integration",
        "Session documentation",
      ],
      color: "pink",
    },
    {
      icon: Eye,
      title: "Eye Specialist Module",
      description:
        "Comprehensive ophthalmology suite with visual acuity testing, refraction management, lens prescription, surgical procedure tracking, and follow-up management.",
      features: [
        "Visual acuity charts",
        "Refraction calculator",
        "Lens prescription",
        "Surgery scheduling",
        "Fundus image storage",
        "Follow-up tracking",
      ],
      color: "orange",
    },
  ];

  const additionalFeatures = [
    {
      icon: Pill,
      title: "Pharmacy Management",
      description: "Integrated pharmacy module with inventory control",
    },
    {
      icon: Stethoscope,
      title: "Clinical Notes",
      description: "SOAP notes and clinical documentation templates",
    },
    {
      icon: ClipboardCheck,
      title: "Consent Forms",
      description: "Digital consent forms and document management",
    },
    {
      icon: CreditCard,
      title: "Insurance Claims",
      description: "Automated insurance verification and claims",
    },
    {
      icon: FileBarChart,
      title: "Analytics Dashboard",
      description: "Real-time insights and performance metrics",
    },
    {
      icon: BellRing,
      title: "Patient Portal",
      description: "Patient self-service portal for records access",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; badge: string }> =
      {
        blue: {
          bg: "bg-blue-100",
          text: "text-blue-600",
          badge: "bg-blue-600",
        },
        green: {
          bg: "bg-green-100",
          text: "text-green-600",
          badge: "bg-green-600",
        },
        purple: {
          bg: "bg-purple-100",
          text: "text-purple-600",
          badge: "bg-purple-600",
        },
        yellow: {
          bg: "bg-yellow-100",
          text: "text-yellow-600",
          badge: "bg-yellow-600",
        },
        red: { bg: "bg-red-100", text: "text-red-600", badge: "bg-red-600" },
        indigo: {
          bg: "bg-indigo-100",
          text: "text-indigo-600",
          badge: "bg-indigo-600",
        },
        teal: {
          bg: "bg-teal-100",
          text: "text-teal-600",
          badge: "bg-teal-600",
        },
        pink: {
          bg: "bg-pink-100",
          text: "text-pink-600",
          badge: "bg-pink-600",
        },
        orange: {
          bg: "bg-orange-100",
          text: "text-orange-600",
          badge: "bg-orange-600",
        },
      };
    return colors[color];
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white mb-4">
              Our Product Suite
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Comprehensive Healthcare IT Solutions
            </h1>
            <p className="text-xl text-blue-100">
              From patient registration to specialized clinical modules, our
              complete suite of products covers every aspect of modern
              healthcare delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Core Modules Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Clinic Management System
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Core modules that form the foundation of efficient clinic
              operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {coreModules.map((module, index) => {
              const colorClass = getColorClasses(module.color);
              return (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-xl transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex items-center justify-center w-12 h-12 ${colorClass.bg} rounded-lg flex-shrink-0`}
                      >
                        <module.icon
                          className={`w-6 h-6 ${colorClass.text}`}
                        />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">
                          {module.title}
                        </CardTitle>
                        <p className="text-sm text-gray-600">
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div
                            className={`w-1.5 h-1.5 ${colorClass.badge} rounded-full`}
                          ></div>
                          <span className="text-sm text-gray-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialized Modules Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Specialized Clinical Modules
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Industry-specific solutions designed for specialized medical
              practices
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {specializedModules.map((module, index) => {
              const colorClass = getColorClasses(module.color);
              return (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-xl transition-shadow"
                >
                  <CardHeader>
                    <div
                      className={`flex items-center justify-center w-14 h-14 ${colorClass.bg} rounded-lg mb-4`}
                    >
                      <module.icon className={`w-7 h-7 ${colorClass.text}`} />
                    </div>
                    <CardTitle className="text-xl mb-2">
                      {module.title}
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      {module.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div
                            className={`w-1.5 h-1.5 ${colorClass.badge} rounded-full`}
                          ></div>
                          <span className="text-sm text-gray-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Additional Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Extended functionality to meet all your healthcare management
              needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-16 md:py-24 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Clipboard className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Seamless Integration
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              All modules work together seamlessly, sharing data in real-time to
              provide a unified experience. No more juggling multiple systems or
              manual data entry between departments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  100%
                </div>
                <div className="text-sm text-gray-600">Cloud-Based SaaS</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  24/7
                </div>
                <div className="text-sm text-gray-600">System Availability</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  Real-Time
                </div>
                <div className="text-sm text-gray-600">Data Synchronization</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
