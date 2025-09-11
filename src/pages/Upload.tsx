import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Upload as UploadIcon, FileAudio, FileVideo, ArrowRight, Clock, Mail } from "lucide-react";
import Header from "@/components/Header";

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidateJobRole, setCandidateJobRole] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const acceptedTypes = [
    "audio/mp3",
    "audio/wav",
    "audio/mpeg",
    "video/mp4",
    "video/quicktime",
    "video/x-msvideo"
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const file = files[0];

    if (file && acceptedTypes.includes(file.type)) {
      setSelectedFile(file);
      toast({
        title: "File selected",
        description: `${file.name} is ready for analysis`,
      });
    } else {
      toast({
        title: "Invalid file type",
        description: "Please select an MP3, WAV, or MP4 file",
        variant: "destructive",
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast({
        title: "File selected",
        description: `${file.name} is ready for analysis`,
      });
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a file to analyze",
        variant: "destructive",
      });
      return;
    }

    if (!candidateName || !candidateEmail || !candidateJobRole) {
      toast({
        title: "Missing information",
        description: "Please fill in all candidate details",
        variant: "destructive",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(candidateEmail)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Store candidate details
    const candidateData = {
      name: candidateName,
      email: candidateEmail,
      jobRole: candidateJobRole,
      fileName: selectedFile.name,
    };
    localStorage.setItem("candidateData", JSON.stringify(candidateData));

    toast({
      title: "Upload started",
      description: "Your interview is being processed...",
    });

    // Simulate upload and redirect to processing
    setTimeout(() => {
      navigate("/processing");
    }, 1000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/5 to-accent-light/5 p-4">
      <Header />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent mb-4">
            Upload Your Interview
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload your audio or video interview file and let our AI analyze your performance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Upload Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="interview-card">
              <CardHeader>
                <CardTitle className="text-2xl">Candidate Details</CardTitle>
                <CardDescription>
                  Please enter the candidate's information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="candidateName">Name</Label>
                  <Input
                    id="candidateName"
                    type="text"
                    placeholder="Candidate Name"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="candidateEmail">Email</Label>
                  <Input
                    id="candidateEmail"
                    type="email"
                    placeholder="Candidate Email"
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="candidateJobRole">Job Role</Label>
                  <Input
                    id="candidateJobRole"
                    type="text"
                    placeholder="Job Role"
                    value={candidateJobRole}
                    onChange={(e) => setCandidateJobRole(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="interview-card">
              <CardHeader>
                <CardTitle className="text-2xl">Select Interview File</CardTitle>
                <CardDescription>
                  Support for MP3, WAV, and MP4 files up to 500MB
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`upload-zone group ${isDragOver ? 'drag-over' : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mp3,.wav,.mp4,.mov,.avi"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
 
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                      <UploadIcon className="w-12 h-12 text-primary" />
                    </div>
 
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">
                        {selectedFile ? "File Selected" : "Drop your file here"}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {selectedFile
                          ? `${selectedFile.name} (${formatFileSize(selectedFile.size)})`
                          : "or click to browse files"
                        }
                      </p>
 
                      {!selectedFile && (
                        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <FileAudio className="w-4 h-4 mr-1" />
                            MP3, WAV
                          </div>
                          <div className="flex items-center">
                            <FileVideo className="w-4 h-4 mr-1" />
                            MP4, MOV
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
 
                {selectedFile && (
                  <div className="mt-6 p-4 bg-accent-light rounded-lg border border-accent/20">
                    <div className="flex items-center space-x-3">
                      {selectedFile.type.startsWith('audio/') ? (
                        <FileAudio className="w-6 h-6 text-accent" />
                      ) : (
                        <FileVideo className="w-6 h-6 text-accent" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-accent">{selectedFile.name}</p>
                        <p className="text-sm text-accent/80">{formatFileSize(selectedFile.size)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedFile(null)}
                        className="text-accent hover:text-accent-foreground hover:bg-accent/20"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <Card className="interview-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-warning" />
                  Processing Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Reports take 5–10 minutes to generate. You'll be notified when it's ready.
                </p>
                <div className="flex items-center text-sm text-accent">
                  <Mail className="w-4 h-4 mr-2" />
                  PDF copy sent by email
                </div>
              </CardContent>
            </Card>

            <Card className="interview-card">
              <CardHeader>
                <CardTitle>What We Analyze</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium mb-1">Speech Quality</div>
                  <div className="text-muted-foreground">Clarity, pace, and fluency</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium mb-1">Content Analysis</div>
                  <div className="text-muted-foreground">Answer structure and relevance</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium mb-1">Confidence Metrics</div>
                  <div className="text-muted-foreground">Tone and delivery assessment</div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleUpload}
              disabled={!selectedFile || !candidateName || !candidateEmail || !candidateJobRole}
              className="w-full h-12 text-lg bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary disabled:opacity-50"
            >
              Upload & Analyze
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
