import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Star, Calendar, Users, Target, Medal, Crown } from "lucide-react";

const Achievements = () => {
  const awards = [
    {
      title: "IEEE Region 10 Outstanding Student Branch Award",
      year: "2023",
      category: "Excellence Award",
      description: "Recognized for exceptional contributions to IEEE activities and outstanding student engagement across all societies and technical areas.",
      impact: "Regional recognition among 200+ student branches",
      icon: Crown,
      color: "bg-yellow-50 text-yellow-600 border-yellow-200"
    },
    {
      title: "Best Technical Paper Award",
      year: "2023",
      category: "Research Excellence",
      description: "Won at the International Conference on Emerging Technologies for our research on 'IoT-based Smart Campus Solutions'.",
      impact: "Published in IEEE Xplore Digital Library",
      icon: Award,
      color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      title: "Innovation Challenge Winner",
      year: "2023",
      category: "Innovation",
      description: "First place in IEEE Innovation Challenge for developing a sustainable energy monitoring system for rural communities.",
      impact: "₹50,000 grant for project implementation",
      icon: Star,
      color: "bg-green-50 text-green-600 border-green-200"
    },
    {
      title: "Outstanding WIE Affinity Group",
      year: "2022",
      category: "Diversity & Inclusion",
      description: "Recognized for promoting women in engineering through mentorship programs and technical workshops.",
      impact: "40% increase in female membership",
      icon: Trophy,
      color: "bg-purple-50 text-purple-600 border-purple-200"
    }
  ];

  const competitions = [
    {
      event: "IEEE Xtreme Programming Competition",
      year: "2023",
      achievement: "Global Rank 156 out of 4,500+ teams",
      participants: ["Rajesh Kumar", "Vikram Singh", "Arjun Patel"],
      category: "Programming"
    },
    {
      event: "IEEE SIGHT Humanitarian Projects",
      year: "2023", 
      achievement: "Runner-up - Rural Healthcare Technology",
      participants: ["Karthik Shetty", "Sneha Reddy", "Meera Thomas"],
      category: "Social Impact"
    },
    {
      event: "IEEE ComSoc Best Student Paper",
      year: "2022",
      achievement: "Best Student Paper Award",
      participants: ["Kavya Nair", "Abhishek Rao"],
      category: "Research"
    },
    {
      event: "Smart City Hackathon",
      year: "2022",
      achievement: "1st Place - IoT Solutions Track",
      participants: ["Priya Sharma", "Anita Joshi", "Rohit Gupta"],
      category: "Innovation"
    }
  ];

  const milestones = [
    {
      metric: "150+",
      label: "Active Members",
      description: "Consistent growth in membership over the past 3 years"
    },
    {
      metric: "25+",
      label: "Awards Won",
      description: "Recognition at local, national, and international levels"
    },
    {
      metric: "100+",
      label: "Events Organized",
      description: "Technical workshops, seminars, and competitions"
    },
    {
      metric: "40+",
      label: "Research Publications",
      description: "Papers published in IEEE and other renowned journals"
    }
  ];

  const impactProjects = [
    {
      title: "Smart Campus Initiative", 
      year: "2023",
      description: "IoT-based energy monitoring and automation system deployed across SMVITM campus",
      impact: "30% reduction in energy consumption",
      beneficiaries: "2000+ students and staff"
    },
    {
      title: "Rural Digital Literacy Program",
      year: "2022-2023",
      description: "Computer literacy and digital skills training in nearby villages",
      impact: "500+ people trained in digital skills",
      beneficiaries: "5 villages in surrounding areas"
    },
    {
      title: "Women in Engineering Mentorship",
      year: "2022-2023", 
      description: "Peer mentorship program connecting senior and junior women engineering students",
      impact: "85% retention rate in engineering programs",
      beneficiaries: "120+ female students"
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-h1 mb-6">Our Achievements</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Celebrating excellence, innovation, and impact through recognition of our 
            outstanding contributions to engineering education, research, and community service.
          </p>
        </div>

        {/* Key Metrics */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth text-center">
                <CardContent className="p-8">
                  <div className="text-h1 font-bold text-primary mb-2">
                    {milestone.metric}
                  </div>
                  <div className="font-semibold mb-3">{milestone.label}</div>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Major Awards */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Major Awards & Recognition</h2>
            <p className="text-muted-foreground">Prestigious awards that highlight our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {awards.map((award, index) => (
              <Card key={index} className={`card-shadow hover-shadow transition-smooth overflow-hidden ${award.color} border-2`}>
                <CardHeader className="bg-white/50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                        <award.icon className="h-8 w-8" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-1">{award.title}</CardTitle>
                        <div className="flex gap-2">
                          <Badge variant="secondary">{award.year}</Badge>
                          <Badge variant="outline">{award.category}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="bg-white/30 p-6">
                  <p className="text-sm mb-4">{award.description}</p>
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="text-xs font-semibold mb-1">Impact:</div>
                    <div className="text-sm">{award.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Competition Results */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Competition Achievements</h2>
            <p className="text-muted-foreground">Outstanding performance in technical competitions and challenges</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitions.map((comp, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{comp.event}</CardTitle>
                      <Badge variant="outline" className="mt-2">{comp.category}</Badge>
                    </div>
                    <Badge variant="default">{comp.year}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="bg-primary/10 text-primary font-semibold text-sm mb-2 p-2 rounded">
                      🏆 {comp.achievement}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-2 flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      Team Members:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {comp.participants.map((member, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {member}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Social Impact Projects */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Impact Projects</h2>
            <p className="text-muted-foreground">Making a difference in our community through technology</p>
          </div>
          <div className="space-y-6">
            {impactProjects.map((project, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                          <Target className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-h3 mb-1">{project.title}</h3>
                          <Badge variant="outline">{project.year}</Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4">{project.description}</p>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-secondary/50 rounded-lg p-4">
                        <div className="text-sm font-semibold mb-1">Direct Impact:</div>
                        <div className="text-sm text-primary font-medium">{project.impact}</div>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-4">
                        <div className="text-sm font-semibold mb-1">Beneficiaries:</div>
                        <div className="text-sm">{project.beneficiaries}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section>
          <Card className="card-shadow bg-primary/5">
            <CardContent className="p-12 text-center">
              <Medal className="h-16 w-16 mx-auto text-primary mb-6" />
              <h3 className="text-h2 mb-4">Join Our Success Story</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Be part of a community that celebrates excellence and creates meaningful impact. 
                Your contributions can be the next achievement we celebrate together.
              </p>
              <Badge variant="secondary" className="text-lg px-6 py-2">
                Applications Open - Join IEEE SMVITM
              </Badge>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Achievements;