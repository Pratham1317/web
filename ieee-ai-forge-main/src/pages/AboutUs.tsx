import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Heart, Zap, Award, Users } from "lucide-react";

const AboutUs = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "Striving for the highest standards in engineering education and professional development.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Maintaining ethical standards and honesty in all our activities and interactions.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Embracing new technologies and creative approaches to solve complex problems.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working together to achieve common goals and support each other's growth.",
    },
  ];

  const milestones = [
    {
      year: "2010",
      title: "Branch Establishment",
      description: "IEEE Student Branch SMVITM was officially established with 25 founding members.",
    },
    {
      year: "2015",
      title: "First International Conference",
      description: "Successfully organized our first international conference on emerging technologies.",
    },
    {
      year: "2018",
      title: "100 Members Milestone",
      description: "Reached 100+ active members, establishing ourselves as a leading student branch.",
    },
    {
      year: "2022",
      title: "Excellence Award",
      description: "Received the IEEE Region 10 Outstanding Student Branch Award.",
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-h1 mb-6">About IEEE Student Branch SMVITM</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            The IEEE Student Branch at Shri Madhwa Vadiraja Institute of Technology and Management 
            is a vibrant community of engineering students dedicated to advancing technology for 
            humanity's benefit. Since our establishment, we have been at the forefront of 
            technical education, professional development, and innovative research.
          </p>
        </div>

        {/* IEEE Overview */}
        <section className="mb-16">
          <Card className="card-shadow">
            <CardHeader className="text-center">
              <CardTitle className="text-h2">What is IEEE?</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    The Institute of Electrical and Electronics Engineers (IEEE) is the world's 
                    largest technical professional organization dedicated to advancing technology 
                    for the benefit of humanity. With over 420,000 members in more than 160 
                    countries, IEEE is a leading authority on engineering, computing, and 
                    technology innovation.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">420K+</div>
                      <div className="text-sm text-muted-foreground">Global Members</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">160+</div>
                      <div className="text-sm text-muted-foreground">Countries</div>
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6">
                  <h3 className="text-h3 mb-4">Our Focus Areas</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Electrical & Electronics Engineering</li>
                    <li>• Computer Science & Technology</li>
                    <li>• Communications & Networking</li>
                    <li>• Power & Energy Systems</li>
                    <li>• Robotics & Automation</li>
                    <li>• Biomedical Engineering</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Mission and Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="card-shadow">
              <CardHeader className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-h2">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed">
                  To provide a platform for engineering students to enhance their technical skills, 
                  engage in professional development activities, and contribute to society through 
                  innovative technological solutions. We aim to bridge the gap between academic 
                  learning and industry requirements while fostering a culture of continuous learning 
                  and ethical practices.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-h2">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed">
                  To be a leading IEEE Student Branch that produces globally competent engineers 
                  who are innovators, leaders, and responsible citizens. We envision creating 
                  an environment where students can explore cutting-edge technologies, develop 
                  entrepreneurial mindsets, and make meaningful contributions to society through 
                  their technical expertise.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-h1 mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">
              These values guide everything we do and help shape the next generation of engineers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth text-center">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-h3 mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Journey Timeline */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-h1 mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground">
              Key milestones in our growth and development as a leading student branch.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardContent className="p-6">
                  <div className="bg-primary text-primary-foreground rounded-lg px-3 py-1 text-sm font-semibold mb-4 inline-block">
                    {milestone.year}
                  </div>
                  <h3 className="text-h3 mb-3">{milestone.title}</h3>
                  <p className="text-muted-foreground text-sm">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;