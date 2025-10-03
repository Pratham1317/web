import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  ExternalLink, 
  Calendar,
  Users,
  Award,
  Download,
  Search,
  Filter,
  Star,
  Zap,
  Globe
} from "lucide-react";

const Publications = () => {
  const { toast } = useToast();

  const handleViewPaper = (title: string) => {
    toast({
      title: "View Paper",
      description: `Opening "${title}" - would redirect to IEEE Xplore or journal website.`,
    });
  };

  const handleDownloadPDF = (title: string) => {
    toast({
      title: "Download PDF",
      description: `Downloading "${title}" - PDF would be served from our repository.`,
    });
  };

  const handleFilter = () => {
    toast({
      title: "Filter Publications",
      description: "Advanced filtering options would open here (by year, category, author, etc.)",
    });
  };

  const handleSearch = () => {
    toast({
      title: "Search Publications",
      description: "Search functionality would allow you to find specific papers and authors.",
    });
  };

  const handleContactResearch = () => {
    toast({
      title: "Research Collaboration",
      description: "Contact our research team at research@smvitm.edu.in for collaboration opportunities.",
    });
  };
  const publications = [
    {
      title: "IoT-Based Smart Campus Energy Management System: A Comprehensive Approach",
      authors: ["Rajesh Kumar", "Dr. Madhava Rao", "Priya Sharma"],
      journal: "IEEE Internet of Things Journal",
      year: "2024",
      volume: "Vol. 11, No. 8",
      pages: "pp. 12453-12467",
      doi: "10.1109/JIOT.2024.1234567",
      type: "Journal",
      category: "IoT & Smart Systems",
      abstract: "This paper presents a comprehensive IoT-based energy management system for smart campus applications, achieving 30% reduction in energy consumption through intelligent monitoring and automated control systems.",
      keywords: ["IoT", "Energy Management", "Smart Campus", "Sustainability"],
      citations: 15,
      featured: true
    },
    {
      title: "Machine Learning Approaches for Predictive Maintenance in Industrial IoT",
      authors: ["Abhishek Rao", "Vikram Singh", "Dr. Sunitha Kumar"],
      journal: "IEEE Transactions on Industrial Informatics",
      year: "2023",
      volume: "Vol. 19, No. 12",
      pages: "pp. 8901-8912", 
      doi: "10.1109/TII.2023.7654321",
      type: "Journal",
      category: "Machine Learning",
      abstract: "Novel machine learning techniques for predictive maintenance in industrial IoT environments, demonstrating 40% improvement in fault prediction accuracy.",
      keywords: ["Machine Learning", "Predictive Maintenance", "Industrial IoT", "Fault Detection"],
      citations: 23,
      featured: true
    },
    {
      title: "Blockchain-Based Secure Communication Framework for Healthcare IoT",
      authors: ["Arjun Patel", "Sneha Reddy", "Dr. Madhava Rao"],
      journal: "IEEE Access",
      year: "2023",
      volume: "Vol. 11",
      pages: "pp. 45678-45690",
      doi: "10.1109/ACCESS.2023.9876543",
      type: "Journal",
      category: "Cybersecurity",
      abstract: "A blockchain-based framework ensuring secure and privacy-preserving communication in healthcare IoT systems with enhanced data integrity.",
      keywords: ["Blockchain", "Healthcare IoT", "Security", "Privacy"],
      citations: 18,
      featured: false
    },
    {
      title: "5G-Enabled Smart Agriculture: Challenges and Solutions",
      authors: ["Kavya Nair", "Meera Thomas", "Dr. Sunitha Kumar"],
      conference: "IEEE International Conference on Communications (ICC)",
      year: "2024",
      location: "Denver, USA",
      pages: "pp. 1234-1239",
      doi: "10.1109/ICC.2024.1357924",
      type: "Conference",
      category: "5G Communications",
      abstract: "Comprehensive analysis of 5G integration in smart agriculture systems, addressing latency, reliability, and energy efficiency challenges.",
      keywords: ["5G", "Smart Agriculture", "IoT", "Precision Farming"],
      citations: 8,
      featured: false
    },
    {
      title: "Women in Engineering: Bridging the Gender Gap in STEM Education",
      authors: ["Meera Thomas", "Priya Sharma", "Dr. Sunitha Kumar"],
      conference: "IEEE Women in Engineering International Leadership Conference",
      year: "2023",
      location: "Virtual Conference",
      pages: "pp. 45-52",
      doi: "10.1109/WEILC.2023.2468135",
      type: "Conference", 
      category: "Education & Diversity",
      abstract: "Analysis of effective strategies for increasing female participation in engineering education and creating inclusive learning environments.",
      keywords: ["Women in Engineering", "STEM Education", "Diversity", "Inclusion"],
      citations: 12,
      featured: false
    },
    {
      title: "Humanitarian Technology Solutions for Rural Healthcare",
      authors: ["Karthik Shetty", "Pooja Kulkarni", "Dr. Madhava Rao"],
      journal: "IEEE Technology and Society Magazine",
      year: "2023",
      volume: "Vol. 42, No. 3",
      pages: "pp. 78-87",
      doi: "10.1109/MTS.2023.8765432",
      type: "Magazine",
      category: "Humanitarian Technology",
      abstract: "Innovative technology solutions addressing healthcare challenges in rural and underserved communities through cost-effective and sustainable approaches.",
      keywords: ["Humanitarian Technology", "Rural Healthcare", "Telemedicine", "Social Impact"],
      citations: 9,
      featured: false
    }
  ];

  const researchAreas = [
    {
      area: "Internet of Things (IoT)",
      publications: 8,
      icon: Globe,
      color: "bg-blue-50 text-blue-600"
    },
    {
      area: "Machine Learning & AI", 
      publications: 6,
      icon: Zap,
      color: "bg-green-50 text-green-600"
    },
    {
      area: "Cybersecurity",
      publications: 5,
      icon: Award,
      color: "bg-purple-50 text-purple-600"
    },
    {
      area: "Communication Systems",
      publications: 7,
      icon: Star,
      color: "bg-orange-50 text-orange-600"
    }
  ];

  const impactMetrics = [
    { metric: "40+", label: "Total Publications", description: "Research papers in IEEE and international journals" },
    { metric: "180+", label: "Total Citations", description: "Citations across all published works" },
    { metric: "8.5", label: "Avg. Impact Factor", description: "Average impact factor of publishing venues" },
    { metric: "15+", label: "Conference Papers", description: "Presentations at international conferences" }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-h1 mb-6">Research Publications</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Advancing the frontiers of knowledge through cutting-edge research and scholarly 
            publications in various domains of engineering and technology.
          </p>
        </div>

        {/* Impact Metrics */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {impactMetrics.map((metric, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth text-center">
                <CardContent className="p-6">
                  <div className="text-h2 font-bold text-primary mb-2">
                    {metric.metric}
                  </div>
                  <div className="font-semibold mb-2">{metric.label}</div>
                  <p className="text-sm text-muted-foreground">
                    {metric.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Research Areas */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Research Focus Areas</h2>
            <p className="text-muted-foreground">Key domains where our research makes significant impact</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchAreas.map((area, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth text-center">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${area.color}`}>
                    <area.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold mb-2">{area.area}</h3>
                  <div className="text-sm text-muted-foreground">
                    {area.publications} Publications
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Publications */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-h2 mb-4">Featured Publications</h2>
            <p className="text-muted-foreground">Highlighting our most impactful research contributions</p>
          </div>
          <div className="space-y-6">
            {publications.filter(pub => pub.featured).map((pub, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth border-l-4 border-l-primary">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-5 w-5 text-yellow-500" />
                        <Badge variant="default">Featured</Badge>
                        <Badge variant="outline">{pub.type}</Badge>
                        <Badge variant="secondary">{pub.category}</Badge>
                      </div>
                      <h3 className="text-h3 mb-3 leading-tight">{pub.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {pub.authors.map((author, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {author}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{pub.citations}</div>
                      <div className="text-xs text-muted-foreground">Citations</div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {pub.abstract}
                  </p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2 text-sm">
                      <div><strong>Publication:</strong> {pub.journal || pub.conference}</div>
                      <div><strong>Year:</strong> {pub.year}</div>
                      <div><strong>Volume/Pages:</strong> {pub.volume || pub.location}, {pub.pages}</div>
                      <div><strong>DOI:</strong> <code className="text-xs bg-secondary px-1 rounded">{pub.doi}</code></div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2">Keywords:</div>
                      <div className="flex flex-wrap gap-1">
                        {pub.keywords.map((keyword, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewPaper(pub.title)}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Paper
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDownloadPDF(pub.title)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* All Publications */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-h2">All Publications</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
          
          <div className="space-y-4">
            {publications.map((pub, index) => (
              <Card key={index} className="card-shadow hover-shadow transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{pub.type}</Badge>
                        <Badge variant="secondary">{pub.category}</Badge>
                        {pub.featured && <Star className="h-4 w-4 text-yellow-500" />}
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {pub.authors.join(", ")}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {pub.year}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {pub.journal || pub.conference} • {pub.volume || pub.location} • {pub.pages}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-lg font-bold text-primary">{pub.citations}</div>
                      <div className="text-xs text-muted-foreground">Citations</div>
                      <div className="flex gap-1 mt-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewPaper(pub.title)}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDownloadPDF(pub.title)}
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Research Collaboration CTA */}
        <section>
          <Card className="card-shadow bg-primary/5">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 mx-auto text-primary mb-6" />
              <h3 className="text-h2 mb-4">Interested in Research Collaboration?</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join our research community and contribute to cutting-edge projects that 
                make a real impact. We welcome collaboration from students, faculty, and 
                industry partners.
              </p>
              <Button size="lg" onClick={handleContactResearch}>
                Contact Research Team
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Publications;