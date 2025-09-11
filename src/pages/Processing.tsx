import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, CheckCircle, Clock, BarChart3 } from "lucide-react";
import Header from "@/components/Header";

const Processing = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    { name: "Uploading file", description: "Securely transferring your interview", icon: Clock },
    { name: "Extracting audio", description: "Processing audio content", icon: Brain },
    { name: "Analyzing speech", description: "AI analyzing your responses", icon: BarChart3 },
    { name: "Generating report", description: "Creating detailed insights", icon: CheckCircle },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15;
        if (newProgress >= 100) {
          clearInterval(interval);
          // Simulate completion after progress reaches 100%
          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
          return 100;
        }
        return newProgress;
      });
    }, 800);

    // Update current step based on progress
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (progress < 25) return 0;
        if (progress < 50) return 1;
        if (progress < 75) return 2;
        return 3;
      });
    }, 500);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [navigate, progress]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/5 to-accent-light/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="interview-card">
          <CardContent className="p-8">
            {/* Header */}
            <Header />
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center progress-pulse">
                    <Brain className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 border-4 border-primary/20 rounded-full progress-spin border-t-primary"></div>
                </div>
              </div>
              
              <h1 className="text-3xl font-bold mb-2">
                Analyzing Your Interview
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Our AI is processing your responses... this may take 5–10 minutes
              </p>

              {/* Progress Bar */}
              <div className="space-y-3">
                <Progress value={progress} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  {Math.round(progress)}% complete
                </p>
              </div>
            </div>

            {/* Processing Steps */}
            <div className="space-y-4 mb-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-300 ${
                      isActive 
                        ? 'bg-primary/10 border border-primary/20' 
                        : isCompleted 
                        ? 'bg-accent/10 border border-accent/20' 
                        : 'bg-muted/30 border border-border/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      isActive 
                        ? 'bg-primary/20' 
                        : isCompleted 
                        ? 'bg-accent/20' 
                        : 'bg-muted'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        isActive 
                          ? 'text-primary' 
                          : isCompleted 
                          ? 'text-accent' 
                          : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        isActive 
                          ? 'text-primary' 
                          : isCompleted 
                          ? 'text-accent' 
                          : 'text-muted-foreground'
                      }`}>
                        {step.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {step.description}
                      </div>
                    </div>
                    {isCompleted && (
                      <CheckCircle className="w-5 h-5 text-accent" />
                    )}
                    {isActive && (
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="text-center">
              <Button
                onClick={() => navigate("/dashboard")}
                variant="outline"
                className="bg-card hover:bg-secondary"
              >
                Go to Dashboard
              </Button>
            </div>

            {/* Fun Fact */}
            <div className="mt-8 p-4 bg-accent-light rounded-lg border border-accent/20">
              <div className="text-center">
                <p className="text-sm font-medium text-accent mb-1">Did you know?</p>
                <p className="text-sm text-accent/80">
                  Our AI analyzes over 50 different speech patterns to provide comprehensive feedback
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Processing;
