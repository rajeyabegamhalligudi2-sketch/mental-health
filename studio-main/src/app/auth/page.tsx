'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquareHeart, Loader2, ArrowLeft, Info, ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useUser } from '@/firebase';
import { initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  
  const router = useRouter();
  const { toast } = useToast();
  const { auth } = useFirebase();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleAuthError = (error: any) => {
    setIsLoading(false);
    let message = "An unexpected error occurred. Please try again.";
    if (error.code === 'auth/invalid-credential') {
      message = "The credentials you entered are incorrect. Please verify your campus email and password.";
    } else if (error.code === 'auth/email-already-in-use') {
      message = "This email is already registered. Please sign in instead.";
    } else if (error.code === 'auth/weak-password') {
      message = "Password is too weak. Please use at least 6 characters.";
    }

    toast({
      variant: "destructive",
      title: "Security Verification Failed",
      description: message,
    });
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsLoading(true);
    
    if (activeTab === 'login') {
      initiateEmailSignIn(auth, email, password, () => {
        setIsLoading(false);
        toast({
          title: "Welcome Back",
          description: "Your session has been securely established.",
        });
      }, handleAuthError);
    } else {
      initiateEmailSignUp(auth, email, password, () => {
        setIsLoading(false);
        toast({
          title: "Account Secured",
          description: "Your MindSpace profile has been created successfully.",
        });
      }, handleAuthError);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Privacy-focused background elements */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xl shadow-primary/20">
              <Lock className="h-8 w-8" />
            </div>
          </div>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground">
            MindSpace Portal
          </h1>
          <p className="text-muted-foreground px-8">Secure access to mental wellness for everyone on campus.</p>
        </div>

        <Tabs defaultValue="login" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 rounded-xl h-12 p-1 bg-muted/50 border shadow-sm">
            <TabsTrigger value="login" className="rounded-lg font-headline">Secure Login</TabsTrigger>
            <TabsTrigger value="register" className="rounded-lg font-headline">Private Access</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="mt-6">
            <Card className="border-none shadow-2xl rounded-3xl overflow-hidden backdrop-blur-sm bg-card/95">
              <CardHeader className="pb-4">
                <CardTitle className="font-headline text-xl text-center">Verify Identity</CardTitle>
                <CardDescription className="text-center">Enter your university credentials to establish a secure session.</CardDescription>
              </CardHeader>
              <form onSubmit={handleAuth}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Campus Email</Label>
                    <Input id="login-email" type="email" required placeholder="name@university.edu" className="rounded-xl h-12" value={email} onChange={(e) => setEmail(e.target.value)} suppressHydrationWarning />
                  </div>
                  <div className="space-y-2 relative">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input id="login-password" type={showPassword ? "text" : "password"} required className="rounded-xl h-12 pr-10" value={password} onChange={(e) => setPassword(e.target.value)} suppressHydrationWarning />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 py-2 px-1 text-[10px] text-muted-foreground">
                    <ShieldCheck className="h-3 w-3 text-green-500" />
                    <span>Your session is protected by end-to-end encryption.</span>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button className="w-full rounded-2xl font-headline h-14 text-lg shadow-lg" disabled={isLoading} suppressHydrationWarning>
                    {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Establish Secure Session"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="register" className="mt-6">
            <Card className="border-none shadow-2xl rounded-3xl overflow-hidden backdrop-blur-sm bg-card/95">
              <CardHeader className="pb-4">
                <CardTitle className="font-headline text-xl text-center">Create Secure Profile</CardTitle>
                <CardDescription className="text-center">Join our private community for confidential support.</CardDescription>
              </CardHeader>
              <form onSubmit={handleAuth}>
                <CardContent className="space-y-4">
                  <Alert className="bg-primary/5 border-primary/20 py-3 rounded-xl mb-2">
                    <Info className="h-4 w-4 text-primary" />
                    <AlertTitle className="text-xs font-bold text-primary">Privacy Guarantee</AlertTitle>
                    <AlertDescription className="text-[10px] text-muted-foreground">
                      MindSpace never shares your identity with academic departments or third parties.
                    </AlertDescription>
                  </Alert>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" required className="rounded-xl h-11" value={firstName} onChange={(e) => setFirstName(e.target.value)} suppressHydrationWarning />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" required className="rounded-xl h-11" value={lastName} onChange={(e) => setLastName(e.target.value)} suppressHydrationWarning />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">Campus Email</Label>
                    <Input id="reg-email" type="email" required placeholder="name@university.edu" className="rounded-xl h-11" value={email} onChange={(e) => setEmail(e.target.value)} suppressHydrationWarning />
                  </div>
                  <div className="space-y-2 relative">
                    <Label htmlFor="reg-password">Create Strong Password</Label>
                    <div className="relative">
                      <Input id="reg-password" type={showPassword ? "text" : "password"} required className="rounded-xl h-11 pr-10" value={password} onChange={(e) => setPassword(e.target.value)} suppressHydrationWarning />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-[10px] text-muted-foreground pl-1">Min. 6 characters recommended for safety.</p>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button className="w-full rounded-2xl font-headline h-14 text-lg shadow-lg" disabled={isLoading} suppressHydrationWarning>
                    {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Activate Secure Profile"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center pt-4">
          <p className="text-[10px] text-muted-foreground flex items-center justify-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            Protected by MindSpace Security Infrastructure
          </p>
        </div>
      </div>
    </div>
  );
}
