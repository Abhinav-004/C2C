import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  Calendar,
  Clock,
  TrendingUp,
  Eye,
  Plus,
  BarChart3
} from "lucide-react";
import Header from "@/components/Header";

interface Interview {
  id: string;
  fileName: string;
  date: string;
  status: 'processing' | 'ready';
  score?: number;
}

const Dashboard = () => {
  const navigate = useNavigate();
  
  // Mock data - in a real app, this would come from an API
  const [interviews] = useState<Interview[]>([
    {
      id: '1',
      fileName: 'Software_Engineer_Interview.mp3',
      date: '2024-01-15',
      status: 'ready',
      score: 87
    },
    {
      id: '2',
      fileName: 'Product_Manager_Mock_Interview.mp4',
      date: '2024-01-14',
      status: 'ready',
      score: 92
    },
    {
      id: '3',
      fileName: 'Data_Scientist_Technical.wav',
      date: '2024-01-13',
      status: 'processing'
    },
    {
      id: '4',
      fileName: 'UX_Designer_Portfolio_Review.mp4',
      date: '2024-01-12',
      status: 'ready',
      score: 78
    }
  ]);

  const completedInterviews = interviews.filter(i => i.status === 'ready');
  const averageScore = completedInterviews.length > 0 
    ? Math.round(completedInterviews.reduce((acc, i) => acc + (i.score || 0), 0) / completedInterviews.length)
    : 0;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-accent';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/5 to-accent-light/5 p-4">
      <Header />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 pt-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent mb-2">
              Your Interviews
            </h1>
            <p className="text-lg text-muted-foreground">
              Track your interview performance and insights
            </p>
          </div>
          <Button
            onClick={() => navigate("/upload")}
            className="mt-4 sm:mt-0 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Interview
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="interview-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Interviews</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{interviews.length}</div>
              <p className="text-xs text-muted-foreground">
                {interviews.filter(i => i.status === 'processing').length} processing
              </p>
            </CardContent>
          </Card>

          <Card className="interview-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(averageScore)}`}>
                {averageScore}%
              </div>
              <p className="text-xs text-muted-foreground">
                Based on {completedInterviews.length} completed interviews
              </p>
            </CardContent>
          </Card>

          <Card className="interview-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {interviews.filter(i => new Date(i.date).getMonth() === new Date().getMonth()).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Interviews analyzed
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Interviews Table */}
        <Card className="interview-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Interview History
            </CardTitle>
            <CardDescription>
              View and manage your interview analysis reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            {interviews.length === 0 ? (
              <div className="text-center py-12">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No interviews yet</h3>
                <p className="text-muted-foreground mb-6">
                  Upload your first interview to get started with AI-powered analysis
                </p>
                <Button
                  onClick={() => navigate("/upload")}
                  className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Interview
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {interviews.map((interview) => (
                  <div
                    key={interview.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{interview.fileName}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(interview.date)}
                          </div>
                          {interview.score && (
                            <div className={`flex items-center font-medium ${getScoreColor(interview.score)}`}>
                              <TrendingUp className="w-4 h-4 mr-1" />
                              {interview.score}%
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Badge 
                        className={
                          interview.status === 'ready' 
                            ? 'status-ready' 
                            : 'status-processing'
                        }
                      >
                        {interview.status === 'ready' ? (
                          <>
                            <FileText className="w-3 h-3 mr-1" />
                            Ready
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3 mr-1" />
                            Processing
                          </>
                        )}
                      </Badge>

                      <Button
                        onClick={() => navigate(`/report/${interview.id}`)}
                        disabled={interview.status !== 'ready'}
                        variant={interview.status === 'ready' ? 'default' : 'ghost'}
                        size="sm"
                        className={
                          interview.status === 'ready'
                            ? 'bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary'
                            : ''
                        }
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;