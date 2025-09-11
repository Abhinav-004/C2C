import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  FileText,
  TrendingUp,
  Shield,
  Zap,
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Get detailed insights and feedback on your interview performance using advanced AI technology."
    },
    {
      icon: TrendingUp,
      title: "Performance Tracking",
      description: "Monitor your progress over time with comprehensive analytics and scoring systems."
    },
    {
      icon: FileText,
      title: "Detailed Reports",
      description: "Receive in-depth analysis reports with actionable recommendations for improvement."
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your interview data is encrypted and stored securely with enterprise-grade security."
    }
  ];

  const benefits = [
    "Upload audio/video interview files",
    "Get instant AI analysis",
    "Track improvement over time",
    "Access detailed feedback reports",
    "Compare with industry standards"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/10 to-accent-light/10">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-br from-primary to-primary-dark rounded-lg">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                Interview Analyzer
              </span>
            </div>
            <Button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <Zap className="w-4 h-4 mr-1" />
            AI-Powered Interview Analysis
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent mb-6">
            Master Your Interviews with AI
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Upload your interview recordings and get instant, detailed feedback powered by advanced AI.
            Improve your performance with actionable insights and track your progress over time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-lg px-8 py-3"
            >
              Start Analyzing
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
              className="text-lg px-8 py-3"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose Interview Analyzer?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with user-friendly design
              to help you excel in your interviews.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="interview-card h-full">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our comprehensive platform provides all the tools you need to prepare for
                and analyze your interview performance.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    <span className="text-base">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:text-right">
              <Card className="interview-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center lg:justify-end">
                    <Users className="w-5 h-5 mr-2 text-primary" />
                    Join Thousands of Users
                  </CardTitle>
                  <CardDescription className="text-center lg:text-right">
                    Trusted by professionals worldwide for interview preparation
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
                  <p className="text-muted-foreground">Interviews Analyzed</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Improve Your Interview Skills?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our platform today and start getting valuable insights from your interview recordings.
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-lg px-8 py-3"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/80 backdrop-blur-sm py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-2 bg-gradient-to-br from-primary to-primary-dark rounded-lg">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent ml-2">
              Interview Analyzer
            </span>
          </div>
          <p className="text-muted-foreground">
            © 2024 Interview Analyzer. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
