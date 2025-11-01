import Sidebar from "../components/Sidebar";
import ApiCard from "../components/ApiCard";
import { MapPin, Mail, FileCheck } from "lucide-react";

const APIs = () => {
  const apis = [
    {
      title: "Location API",
      description: "Get precise geolocation data from IP addresses, including country, city, coordinates, and timezone information.",
      endpoint: "GET /v1/location/lookup?ip=8.8.8.8",
      icon: MapPin,
      category: "Geolocation",
    },
    {
      title: "Email Verification API",
      description: "Validate email addresses in real-time with syntax checking, domain validation, and deliverability testing.",
      endpoint: "POST /v1/email/verify",
      icon: Mail,
      category: "Verification",
    },
    {
      title: "Form Data API",
      description: "Collect and validate form submissions with automatic spam detection and data sanitization.",
      endpoint: "POST /v1/form/submit",
      icon: FileCheck,
      category: "Data Collection",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Available APIs</h1>
            <p className="text-muted-foreground">
              Explore our suite of powerful APIs designed for modern applications
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {apis.map((api) => (
              <ApiCard key={api.title} {...api} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default APIs;
