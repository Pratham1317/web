import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Wifi, 
  Cpu, 
  Eye, 
  Users2, 
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Award,
  BookOpen,
  Wrench
} from "lucide-react";

const Societies = () => {
  const { toast } = useToast();

  const handleJoinSociety = (societyName: string) => {
    toast({
      title: `Join ${societyName}`,
      description: "Thank you for your interest! Registration forms will be available soon.",
    });
  };

  const handleLearnMore = () => {
    toast({
      title: "More Information",
      description: "Detailed information brochures will be available at the IEEE office.",
    });
  };

  const handleContactUs = () => {
    toast({
      title: "Contact IEEE SMVITM",
      description: "You can reach us at ieee@smvitm.edu.in or visit our office in Block A.",
    });
  };
  const societies = [
    {
      id: "comsoc",
      name: "Communication Society",
      icon: Wifi,
      color: "bg-blue-50 text-blue-600 border-blue-200",
      description: "Advancing the theory and practice of communications and related technologies",
      fullDescription: "The IEEE Communications Society (ComSoc) focuses on the advancement of the science and art of telecommunications. We organize workshops, seminars, and projects related to wireless communications, networking protocols, and emerging communication technologies.",
      coordinator: "Kavya Nair",
      members: "45+",
      established: "2012",
      activities: [
        "5G and Wireless Communication Workshops",
        "Network Security Seminars", 
        "IoT Communication Projects",
        "Technical Paper Presentations"
      ],
      recentEvents: [
        { title: "5G Technology Workshop", date: "March 2024", participants: 80 },
        { title: "Network Security Seminar", date: "February 2024", participants: 65 },
        { title: "IoT Project Exhibition", date: "January 2024", participants: 120 }
      ]
    },
    {
      id: "cs",
      name: "Computer Society", 
      icon: Cpu,
      color: "bg-green-50 text-green-600 border-green-200",
      description: "Promoting excellence in computer science and engineering disciplines",
      fullDescription: "The IEEE Computer Society is dedicated to advancing the theory, practice, and application of computer and information processing science and technology. We focus on software development, algorithms, artificial intelligence, and emerging computing paradigms.",
      coordinator: "Abhishek Rao",
      members: "60+",
      established: "2011",
      activities: [
        "AI/ML Workshops and Bootcamps",
        "Competitive Programming Events",
        "Open Source Project Development",
        "Industry Expert Sessions"
      ],
      recentEvents: [
        { title: "Machine Learning Bootcamp", date: "March 2024", participants: 95 },
        { title: "Coding Competition", date: "February 2024", participants: 150 },
        { title: "Open Source Workshop", date: "January 2024", participants: 70 }
      ]
    },
    {
      id: "sight",
      name: "SIGHT",
      icon: Eye,
      color: "bg-purple-50 text-purple-600 border-purple-200",
      description: "Special Interest Group on Humanitarian Technology",
      fullDescription: "IEEE SIGHT (Special Interest Group on Humanitarian Technology) applies technology to improve the quality of life in underserved communities globally. We work on projects that address pressing humanitarian challenges using engineering solutions.",
      coordinator: "Karthik Shetty",
      members: "25+",
      established: "2015",
      activities: [
        "Rural Technology Solutions",
        "Sustainable Energy Projects",
        "Healthcare Technology Development",
        "Community Outreach Programs"
      ],
      recentEvents: [
        { title: "Rural Solar Project", date: "March 2024", participants: 30 },
        { title: "Healthcare Tech Hackathon", date: "February 2024", participants: 45 },
        { title: "Community Workshop", date: "January 2024", participants: 85 }
      ]
    },
    {
      id: "wie",
      name: "Women in Engineering (WIE)",
      icon: Users2,
      color: "bg-pink-50 text-pink-600 border-pink-200", 
      description: "Inspiring and empowering women in engineering and technology",
      fullDescription: "IEEE Women in Engineering (WIE) is dedicated to promoting women engineers and scientists, and inspiring girls around the world to follow their academic interests in a career in engineering. We provide mentorship, networking, and professional development opportunities.",
      coordinator: "Meera Thomas",
      members: "35+",
      established: "2013",
      activities: [
        "Women Leadership Workshops",
        "Mentorship Programs",
        "Technical Skill Development",
        "Industry Networking Events"
      ],
      recentEvents: [
        { title: "Women in Tech Conference", date: "March 2024", participants: 120 },
        { title: "Leadership Workshop", date: "February 2024", participants: 60 },
        { title: "Mentorship Meet", date: "January 2024", participants: 40 }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-h1 mb-6">IEEE Societies</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Our diverse societies bring together students with shared interests in specific 
            technical areas, providing focused learning opportunities and professional development 
            in specialized engineering domains.
          </p>
        </div>

        {/* Societies Grid */}
        <div className="space-y-16">
          {societies.map((society, index) => (
            <section key={society.id} className="scroll-mt-24" id={society.id}>
              <Card className="card-shadow hover-shadow transition-smooth overflow-hidden">
                {/* Society Header */}
                <CardHeader className={`${society.color} border-b`}>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                        <society.icon className="h-8 w-8" />
                      </div>
                      <div>
                        <CardTitle className="text-h2 mb-2">{society.name}</CardTitle>
                        <p className="text-sm opacity-80">{society.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary">
                        <Users2 className="w-3 h-3 mr-1" />
                        {society.members} Members
                      </Badge>
                      <Badge variant="outline">Est. {society.established}</Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Main Content */}
                    <div className="lg:col-span-2 p-8">
                      <div className="mb-8">
                        <h3 className="text-h3 mb-4">About {society.name}</h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {society.fullDescription}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Users2 className="h-4 w-4 text-primary" />
                            <span><strong>Coordinator:</strong> {society.coordinator}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-8">
                        <h4 className="text-lg font-semibold mb-4 flex items-center">
                          <Wrench className="h-5 w-5 mr-2 text-primary" />
                          Key Activities
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {society.activities.map((activity, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm">
                              <ArrowRight className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                              <span>{activity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button 
                        className="w-full sm:w-auto"
                        onClick={() => handleJoinSociety(society.name)}
                      >
                        Join {society.name}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>

                    {/* Recent Events Sidebar */}
                    <div className="bg-secondary/30 p-8 border-l">
                      <h4 className="text-lg font-semibold mb-6 flex items-center">
                        <Calendar className="h-5 w-5 mr-2 text-primary" />
                        Recent Events
                      </h4>
                      <div className="space-y-4">
                        {society.recentEvents.map((event, i) => (
                          <Card key={i} className="p-4">
                            <h5 className="font-semibold text-sm mb-2">{event.title}</h5>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {event.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <Users2 className="h-3 w-3" />
                                {event.participants}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                      
                      <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                        <h5 className="font-semibold text-sm mb-2 flex items-center">
                          <Award className="h-4 w-4 mr-1 text-primary" />
                          Achievement Highlight
                        </h5>
                        <p className="text-xs text-muted-foreground">
                          Best Society Award 2023 for outstanding contribution to technical education.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          ))}
        </div>

        {/* Join CTA */}
        <section className="mt-16">
          <Card className="card-shadow bg-primary/5">
            <CardContent className="p-12 text-center">
              <h3 className="text-h2 mb-4">Ready to Get Involved?</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join one of our societies and connect with like-minded students who share 
                your passion for technology and innovation. Each society offers unique 
                opportunities for learning, networking, and professional growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleLearnMore}>
                  <BookOpen className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
                <Button variant="outline" size="lg" onClick={handleContactUs}>
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Societies;