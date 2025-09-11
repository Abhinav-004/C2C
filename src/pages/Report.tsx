import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  ArrowLeft,
  TrendingUp,
  MessageSquare,
  Clock,
  Star,
  CheckCircle,
  AlertTriangle,
  Lightbulb
} from "lucide-react";
import Header from "@/components/Header";
import html2pdf from "html2pdf.js";

const Report = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - in a real app, this would be fetched based on the ID
  const reportData = {
    fileName: "Software_Engineer_Interview.mp3",
    date: "2024-01-15",
    duration: "45 minutes",
    overallScore: 87,
    scores: {
      communication: 92,
      technical: 85,
      problemSolving: 89,
      confidence: 82
    },
    questions: [
      {
        id: 1,
        question: "Tell me about yourself and your background",
        score: 90,
        feedback: "Excellent structure and clear communication. Good balance of personal and professional information.",
        strengths: ["Clear articulation", "Well organized", "Professional tone"],
        improvements: ["Could be more concise"]
      },
      {
        id: 2,
        question: "Describe a challenging project you worked on",
        score: 85,
        feedback: "Good use of STAR method. Technical details were well explained.",
        strengths: ["Technical depth", "Problem-solving approach", "Results-oriented"],
        improvements: ["More specific metrics", "Timeline clarity"]
      },
      {
        id: 3,
        question: "Where do you see yourself in 5 years?",
        score: 88,
        feedback: "Realistic goals aligned with company growth. Shows ambition and planning.",
        strengths: ["Realistic expectations", "Company alignment", "Growth mindset"],
        improvements: ["More specific milestones"]
      }
    ],
    suggestions: [
      "Practice quantifying your achievements with specific metrics",
      "Work on reducing filler words (um, uh) for more confident delivery",
      "Prepare more detailed examples for behavioral questions",
      "Research the company's recent projects to show deeper interest",
      "Practice technical explanations for non-technical audiences"
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-accent';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-accent/10 border-accent/20';
    if (score >= 80) return 'bg-primary/10 border-primary/20';
    if (score >= 70) return 'bg-warning/10 border-warning/20';
    return 'bg-destructive/10 border-destructive/20';
  };

  const handleDownloadPDF = () => {
    const element = document.querySelector('.max-w-6xl') as HTMLElement;
    if (!element) return;

    const opt = {
      margin: 1,
      filename: `Interview_Report_${reportData.fileName.replace('.mp3', '')}_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/5 to-accent-light/5 p-4">
      <Header />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-8">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate("/dashboard")}
              variant="ghost"
              size="sm"
              className="hover:bg-secondary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Interview Report</h1>
              <p className="text-muted-foreground">
                {new Date(reportData.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
          <Button
            onClick={handleDownloadPDF}
            className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card className="interview-card">
              <CardHeader>
                <CardTitle>Interview Overview</CardTitle>
                <CardDescription>{reportData.fileName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Duration</div>
                    <div className="font-medium flex items-center justify-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {reportData.duration}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Questions</div>
                    <div className="font-medium flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      {reportData.questions.length}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Average</div>
                    <div className={`font-medium flex items-center justify-center ${getScoreColor(reportData.overallScore)}`}>
                      <Star className="w-4 h-4 mr-1" />
                      {reportData.overallScore}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Status</div>
                    <Badge className="status-ready">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Complete
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Question Analysis */}
            <Card className="interview-card">
              <CardHeader>
                <CardTitle>Question-wise Analysis</CardTitle>
                <CardDescription>Detailed breakdown of your responses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {reportData.questions.map((question, index) => (
                  <div key={question.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">
                          Q{index + 1}: {question.question}
                        </h4>
                        <div className="flex items-center space-x-4">
                          <div className={`px-3 py-1 rounded-full border ${getScoreBgColor(question.score)}`}>
                            <span className={`font-medium ${getScoreColor(question.score)}`}>
                              {question.score}%
                            </span>
                          </div>
                          <Progress value={question.score} className="flex-1 max-w-32" />
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4">{question.feedback}</p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-accent mb-2 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Strengths
                        </h5>
                        <ul className="text-sm space-y-1">
                          {question.strengths.map((strength, i) => (
                            <li key={i} className="text-muted-foreground">• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-warning mb-2 flex items-center">
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          Areas for Improvement
                        </h5>
                        <ul className="text-sm space-y-1">
                          {question.improvements.map((improvement, i) => (
                            <li key={i} className="text-muted-foreground">• {improvement}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggestions */}
            <Card className="interview-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-warning" />
                  Actionable Suggestions
                </CardTitle>
                <CardDescription>Personalized recommendations to improve your interview performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {reportData.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="p-1 bg-primary/10 rounded-full mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <span className="text-sm">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Overall Score */}
            <Card className="interview-card">
              <CardHeader className="text-center">
                <CardTitle>Overall Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="score-circle mx-auto mb-4">
                  {reportData.overallScore}%
                </div>
                <p className="text-sm text-muted-foreground">
                  Above average performance with room for improvement
                </p>
              </CardContent>
            </Card>

            {/* Category Scores */}
            <Card className="interview-card">
              <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(reportData.scores).map(([category, score]) => (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium capitalize">
                        {category.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className={`text-sm font-medium ${getScoreColor(score)}`}>
                        {score}%
                      </span>
                    </div>
                    <Progress value={score} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="interview-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => navigate("/upload")}
                  variant="outline" 
                  className="w-full justify-start bg-card hover:bg-secondary"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Upload New Interview
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start bg-card hover:bg-secondary"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Share Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
