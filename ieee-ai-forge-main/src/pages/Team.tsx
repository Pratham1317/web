import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin, Github, Users, Crown, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Team = () => {
  const { toast } = useToast();

  const handleLinkedInClick = (memberName: string) => {
    toast({
      title: "LinkedIn Profile",
      description: `${memberName}'s LinkedIn profile would open here. Professional networking at its best!`,
    });
  };
  const executiveBoard = [
    {
      name: "Rajesh Kumar",
      position: "Chairperson",
      department: "Computer Science",
      year: "Final Year",
      email: "rajesh.kumar@ieee.org",
      specialization: "Machine Learning & AI",
      achievements: ["Best Paper Award 2023", "IEEE R10 Student Award"],
    },
    {
      name: "Priya Sharma",
      position: "Vice Chairperson",
      department: "Electronics & Communication",
      year: "Pre-Final Year",
      email: "priya.sharma@ieee.org",
      specialization: "IoT & Embedded Systems",
      achievements: ["Technical Lead - Smart City Project"],
    },
    {
      name: "Arjun Patel",
      position: "Secretary",
      department: "Information Science",
      year: "Final Year",
      email: "arjun.patel@ieee.org",
      specialization: "Cybersecurity & Blockchain",
      achievements: ["Hackathon Winner 2023"],
    },
    {
      name: "Sneha Reddy",
      position: "Treasurer",
      department: "Electrical Engineering",
      year: "Pre-Final Year",
      email: "sneha.reddy@ieee.org",
      specialization: "Power Systems & Renewable Energy",
      achievements: ["Innovation Challenge Winner"],
    },
  ];

  const coordinators = [
    {
      category: "Technical Coordinators",
      members: [
        { name: "Vikram Singh", department: "CSE", role: "Web Development Lead" },
        { name: "Anita Joshi", department: "ECE", role: "Hardware Projects Lead" },
        { name: "Rohit Gupta", department: "ISE", role: "Software Projects Lead" },
      ],
    },
    {
      category: "Society Coordinators",
      members: [
        { name: "Kavya Nair", department: "ECE", role: "Communications Society" },
        { name: "Abhishek Rao", department: "CSE", role: "Computer Society" },
        { name: "Meera Thomas", department: "EEE", role: "WIE Coordinator" },
        { name: "Karthik Shetty", department: "CSE", role: "SIGHT Coordinator" },
      ],
    },
    {
      category: "Event Coordinators",
      members: [
        { name: "Pooja Kulkarni", department: "ISE", role: "Workshop Coordinator" },
        { name: "Suresh Babu", department: "ECE", role: "Seminar Coordinator" },
        { name: "Deepika Agarwal", department: "CSE", role: "Competition Coordinator" },
      ],
    },
  ];

  const faculty = [
    {
      name: "Dr. Madhava Rao",
      position: "Branch Counselor",
      department: "Computer Science & Engineering",
      qualification: "Ph.D in Computer Science",
      specialization: "Data Mining & Machine Learning",
      experience: "15+ years",
    },
    {
      name: "Dr. Sunitha Kumar",
      position: "Co-Counselor",
      department: "Electronics & Communication",
      qualification: "Ph.D in Electronics",
      specialization: "Signal Processing & IoT",
      experience: "12+ years",
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-h1 mb-6">Our Team</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Meet the dedicated individuals who drive IEEE SMVITM forward through 
            their leadership, expertise, and commitment to excellence.
          </p>
        </div>

        {/* Faculty Advisors */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Faculty Advisors</h2>
            <p className="text-muted-foreground">Our experienced mentors and guides</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faculty.map((member, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Crown className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-h3 mb-1">{member.name}</h3>
                    <Badge variant="secondary" className="mb-3">{member.position}</Badge>
                    <p className="text-muted-foreground text-sm mb-3">{member.department}</p>
                    <div className="space-y-1 text-sm">
                      <p><strong>Qualification:</strong> {member.qualification}</p>
                      <p><strong>Specialization:</strong> {member.specialization}</p>
                      <p><strong>Experience:</strong> {member.experience}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Executive Board */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Executive Board</h2>
            <p className="text-muted-foreground">Leading the branch towards excellence and innovation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {executiveBoard.map((member, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardHeader className="text-center pb-4">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge variant="default" className="mt-2">{member.position}</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <p><strong>Department:</strong> {member.department}</p>
                    <p><strong>Year:</strong> {member.year}</p>
                    <p><strong>Specialization:</strong> {member.specialization}</p>
                  </div>
                  
                  {member.achievements && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center">
                        <Award className="h-4 w-4 mr-1 text-primary" />
                        Achievements
                      </h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {member.achievements.map((achievement, i) => (
                          <li key={i}>• {achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex justify-center pt-2">
                    <div className="flex space-x-2">
                      <a href={`mailto:${member.email}`} className="text-primary hover:text-primary/80">
                        <Mail className="h-4 w-4" />
                      </a>
                      <button 
                        onClick={() => handleLinkedInClick(member.name)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Linkedin className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Coordinators */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Coordinators & Teams</h2>
            <p className="text-muted-foreground">Specialized teams driving different aspects of our activities</p>
          </div>
          
          {coordinators.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-12">
              <h3 className="text-h3 mb-6 text-center">{group.category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.members.map((member, index) => (
                  <Card key={index} className="card-shadow hover-shadow transition-smooth">
                    <CardContent className="p-6 text-center">
                      <div className="bg-secondary/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-1">{member.name}</h4>
                      <Badge variant="outline" className="mb-2 text-xs">{member.department}</Badge>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Join Our Team CTA */}
        <section className="mt-16 text-center">
          <Card className="card-shadow bg-primary/5">
            <CardContent className="p-12">
              <h3 className="text-h2 mb-4">Want to Join Our Team?</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're always looking for passionate students who want to make a difference. 
                Join us and be part of an amazing community dedicated to technological excellence.
              </p>
              <Badge variant="secondary" className="text-lg px-6 py-2">
                Applications Open Soon
              </Badge>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Team;