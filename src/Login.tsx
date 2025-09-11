import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Chrome, FileText, Brain } from "lucide-react";
import emailjs from '@emailjs/browser';
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  // EmailJS configuration - Replace with your actual IDs
  const SERVICE_ID = 'service_f1x86sh';
  const TEMPLATE_ID = 'template_6ls8mti';
  const PUBLIC_KEY = '3oxqyk0s5F1x1XFoR';

  const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const sendOtp = async () => {
    const otpCode = generateOtp();
    setGeneratedOtp(otpCode);

    try {
      console.log('Sending OTP with params:', {
        serviceId: SERVICE_ID,
        templateId: TEMPLATE_ID,
        publicKey: PUBLIC_KEY,
        email: email,
        otp: otpCode
      });

      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          email: email,  // Changed from 'to_email' to 'email'
          otp: otpCode,
        },
        PUBLIC_KEY
      );

      console.log('EmailJS result:', result);
      setOtpSent(true);
      toast({
        title: "OTP Sent",
        description: "Please check your email for the OTP.",
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      console.error('Error details:', {
        status: error?.status,
        text: error?.text,
        name: error?.name,
        message: error?.message
      });
      toast({
        title: "Error",
        description: `Failed to send OTP: ${error?.text || error?.message || 'Bad request (400) - check template variables'}. Please try again.`,
        variant: "destructive",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      sendOtp();
    } else {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
    }
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      toast({
        title: isLogin ? "Welcome back!" : "Account created!",
        description: isLogin ? "You've been logged in successfully." : "Your account has been created successfully.",
      });
      // Set auth state on successful login
      login();
      navigate("/upload");
    } else {
      toast({
        title: "Invalid OTP",
        description: "Please enter the correct OTP.",
        variant: "destructive",
      });
    }
  };

  const handleResendOtp = () => {
    sendOtp();
  };

  const handleGoogleSignup = () => {
    toast({
      title: "Google Sign In",
      description: "Google authentication would be implemented here",
    });
    login();
    navigate("/upload");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/10 to-accent-light/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-primary to-primary-dark rounded-xl">
              <Brain className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
            Interview Analyzer
          </h1>
          <p className="text-muted-foreground mt-2">
            AI-powered interview analysis platform
          </p>
        </div>

        <Card className="interview-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {isLogin ? "Welcome back" : "Create account"}
            </CardTitle>
            <CardDescription>
              {isLogin
                ? "Enter your credentials to access your dashboard"
                : "Sign up to start analyzing your interviews"
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!otpSent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11"
                  />
                </div>
                <Button type="submit" className="w-full h-11 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary">
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <Label htmlFor="otp">Enter OTP</Label>
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={(value) => setOtp(value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <div className="flex justify-between">
                  <Button onClick={handleVerifyOtp} className="w-1/2 mr-2">
                    Verify OTP
                  </Button>
                  <Button onClick={handleResendOtp} variant="outline" className="w-1/2 ml-2">
                    Resend OTP
                  </Button>
                </div>
              </div>
            )}

            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-card px-2 text-sm text-muted-foreground">or</span>
              </div>
            </div>

            <Button
              onClick={handleGoogleSignup}
              variant="outline"
              className="w-full h-11 bg-card hover:bg-secondary"
            >
              <Chrome className="w-5 h-5 mr-2" />
              Sign up with Google
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-primary hover:text-primary-dark transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default Login;