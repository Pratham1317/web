import { ArrowRight, Users, Trophy, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const HeroSection = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const stats = [
    { icon: Users, label: "Active Members", value: "150+" },
    { icon: Trophy, label: "Achievements", value: "25+" },
    { icon: BookOpen, label: "Publications", value: "40+" },
  ];

  const handleJoinIEEE = () => {
    toast({
      title: "Join IEEE SMVITM",
      description: "Membership registration will open soon. Stay tuned for updates!",
    });
  };

  const handleExploreSocieties = () => {
    navigate("/societies");
  };

  return (
    <section className="relative overflow-hidden">
      {/* Hero Background */}
      <div className="hero-gradient py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-hero mb-6 leading-tight">
              IEEE Student Branch
              <span className="block text-accent-foreground">SMVITM</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-90">
              Empowering future engineers through innovation, collaboration, and 
              professional development in technology and engineering excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg px-8 py-3"
                onClick={handleJoinIEEE}
              >
                Join IEEE
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-primary"
                onClick={handleExploreSocieties}
              >
                Explore Societies
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="card-shadow hover-shadow transition-smooth border-0"
              >
                <CardContent className="p-8 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-h2 font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;