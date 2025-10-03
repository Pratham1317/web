import HeroSection from "@/components/HeroSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  Cpu, 
  Wifi, 
  Eye, 
  Users2, 
  Calendar, 
  Award,
  ArrowRight,
  Target,
  Lightbulb,
  Globe
} from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const societies = [
    {
      icon: Wifi,
      name: "Communication Society",
      description: "Advancing communication technologies and systems",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Cpu,
      name: "Computer Society",
      description: "Promoting computer science and engineering excellence",
      color: "bg-green-50 text-green-600",
    },
    {
      icon: Eye,
      name: "SIGHT",
      description: "Special Interest Group on Humanitarian Technology",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: Users2,
      name: "WIE",
      description: "Women in Engineering - Inspiring and empowering",
      color: "bg-pink-50 text-pink-600",
    },
  ];

  const quickLinks = [
    {
      icon: Calendar,
      title: "Upcoming Events",
      description: "Stay updated with our latest workshops and seminars",
      link: "/events",
    },
    {
      icon: Award,
      title: "Recent Achievements",
      description: "Celebrating our members' success stories",
      link: "/achievements",
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "Learn about IEEE SMVITM's goals and objectives",
      link: "/about",
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Mission Statement */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-h1 mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              IEEE Student Branch SMVITM is committed to fostering innovation, 
              professional development, and technical excellence among engineering students. 
              We provide a platform for learning, networking, and contributing to the 
              advancement of technology for humanity's benefit.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-h3 mb-2">Innovation</h3>
                <p className="text-muted-foreground">Encouraging creative solutions to real-world problems</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-h3 mb-2">Collaboration</h3>
                <p className="text-muted-foreground">Building strong professional networks and partnerships</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-h3 mb-2">Impact</h3>
                <p className="text-muted-foreground">Creating technology solutions that benefit society</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IEEE Societies */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-h1 mb-4">IEEE Societies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse societies, each dedicated to advancing specific 
              areas of engineering and technology.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {societies.map((society, index) => (
              <Card 
                key={index} 
                className="card-shadow hover-shadow transition-smooth group cursor-pointer"
                onClick={() => navigate("/societies")}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${society.color} group-hover:scale-110 transition-smooth`}>
                    <society.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-lg">{society.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground text-sm">
                    {society.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => navigate("/societies")}
            >
              Explore All Societies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-h1 mb-4">Quick Links</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {quickLinks.map((link, index) => (
              <Card 
                key={index} 
                className="card-shadow hover-shadow transition-smooth group cursor-pointer"
                onClick={() => navigate(link.link)}
              >
                <CardContent className="p-8">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                    <link.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-h3 mb-2">{link.title}</h3>
                  <p className="text-muted-foreground mb-4">{link.description}</p>
                  <Button variant="ghost" className="p-0 h-auto">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;