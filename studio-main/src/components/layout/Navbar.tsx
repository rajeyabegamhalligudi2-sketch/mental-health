'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  MessageSquareHeart,
  Calendar,
  BookOpen,
  Users,
  Menu,
  Home,
  LogOut,
  AlertCircle,
  PhoneCall,
  ShieldAlert,
  Clock,
  ChevronRight,
  Wind,
  Activity,
  Lock,
  Share2,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'AI Support', href: '/chat', icon: MessageSquareHeart },
  { name: 'Bookings', href: '/booking', icon: Calendar },
  { name: 'Resources', href: '/resources', icon: BookOpen },
  { name: 'Peer Forum', href: '/forum', icon: Users },
];

const crisisSteps = [
  { text: "Stop and find a safe, quiet space.", icon: Home },
  { text: "Take 5 deep belly breaths (4s in, 4s hold, 4s out).", icon: Wind },
  { text: "Look around and identify 3 things you can see.", icon: ShieldAlert },
];

const emergencyContacts = [
  {
    name: "Campus Ambulance (24/7)",
    number: "102",
    description: "Vehicle: JK-01-AMB-108 | Driver (Sandeep): 94191-23456",
    icon: Activity,
    color: "text-red-600",
    bgColor: "bg-red-100",
    category: "Medical Emergency"
  },
  {
    name: "Tele-MANAS (Mental Health)",
    number: "14416",
    description: "24/7 Free National Mental Health Helpline",
    icon: MessageSquareHeart,
    color: "text-primary",
    bgColor: "bg-primary/10",
    category: "Mental Health"
  },
  {
    name: "National Crisis Hotline",
    number: "988",
    description: "Suicide & Crisis Lifeline (Available 24/7)",
    icon: ShieldAlert,
    color: "text-red-600",
    bgColor: "bg-red-50",
    category: "Crisis"
  },
  {
    name: "MSDMA Control Room",
    number: "1070",
    description: "Meghalaya State Disaster Management",
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    category: "Disaster"
  },
  {
    name: "Campus Security",
    number: "0194-227-2111",
    description: "University Emergency Response Team",
    icon: PhoneCall,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    category: "Local"
  }
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const handleShare = () => {
    const localLink = "http://localhost:9002";
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(localLink).then(() => {
        toast({
          title: "Demo Link Copied",
          description: `Access MindSpace at: ${localLink}`,
        });
      }).catch(() => {
        toast({
          variant: "destructive",
          title: "Copy Failed",
          description: `Please manually copy: ${localLink}`,
        });
      });
    }
  };

  const EmergencyDialog = ({ trigger }: { trigger: React.ReactNode }) => (
    <Dialog open={isEmergencyOpen} onOpenChange={setIsEmergencyOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px] rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
        <div className="bg-destructive p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl flex items-center gap-3">
              <ShieldAlert className="h-8 w-8 animate-pulse" />
              Crisis Support Center
            </DialogTitle>
            <DialogDescription className="text-destructive-foreground opacity-90 text-sm mt-1">
              Immediate, authoritative assistance available 24/7.
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="p-6 space-y-6 bg-background max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Immediate Action Steps</h4>
            <div className="space-y-2">
              {crisisSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30 border border-transparent">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-[10px] font-bold text-destructive">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-foreground/80 leading-snug">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <Link href="/chat" onClick={() => setIsEmergencyOpen(false)}>
            <div className="group flex items-center justify-between p-4 rounded-2xl bg-primary/5 border border-primary/20 transition-all hover:bg-primary/10">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                  <MessageSquareHeart className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Talk to Mindy AI</h4>
                  <p className="text-[10px] text-muted-foreground">Immediate coping guidance</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
          </Link>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Authoritative Helplines</h4>
            {emergencyContacts.map((contact) => (
              <div 
                key={contact.name} 
                className="group flex items-center justify-between p-4 rounded-2xl border bg-card transition-all hover:shadow-md hover:border-primary/20"
              >
                <div className="flex items-center gap-4">
                  <div className={cn("p-2.5 rounded-xl", contact.bgColor)}>
                    <contact.icon className={cn("h-5 w-5", contact.color)} />
                  </div>
                  <div className="max-w-[180px]">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm leading-none truncate">{contact.name}</h4>
                    </div>
                    <span className="text-[8px] font-black uppercase text-muted-foreground/50 block mt-1">{contact.category}</span>
                    <p className="text-[10px] text-muted-foreground mt-1 leading-tight">{contact.description}</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full font-bold h-9 px-4 gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary shrink-0"
                  onClick={() => window.location.href = `tel:${contact.number}`}
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {contact.number}
                </Button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t flex items-center gap-2 text-[10px] text-muted-foreground justify-center">
            <Clock className="h-3 w-3" />
            <span>All helplines are monitored 24/7/365.</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md" suppressHydrationWarning>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.02]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <MessageSquareHeart className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-primary">
            MindSpace
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-1 lg:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-accent hover:text-primary',
                pathname === item.href ? 'text-primary bg-primary/5' : 'text-muted-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
          
          <div className="h-6 w-px bg-border mx-2" />
          
          <EmergencyDialog 
            trigger={
              <Button 
                variant="default" 
                size="sm" 
                className="font-headline rounded-full px-5 shadow-lg bg-destructive hover:bg-destructive/90 text-white" 
                suppressHydrationWarning
              >
                Emergency Help
              </Button>
            }
          />

          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleShare}
            className="gap-2 rounded-full text-muted-foreground hover:text-primary transition-colors font-headline" 
            suppressHydrationWarning
            title="Copy Demo Link"
          >
            <Globe className="h-4 w-4" />
            <span className="hidden lg:inline">Port: 9002</span>
          </Button>

          {user ? (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLogout}
              className="gap-2 rounded-full text-muted-foreground hover:text-primary transition-colors font-headline" 
              suppressHydrationWarning
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          ) : (
            <Button asChild variant="ghost" size="sm" className="gap-2 rounded-full text-primary font-headline" suppressHydrationWarning>
              <Link href="/auth">
                <Lock className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 md:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleShare}
            className="rounded-full h-8 w-8 text-muted-foreground"
            suppressHydrationWarning
          >
            <Globe className="h-4 w-4" />
          </Button>
          <EmergencyDialog 
            trigger={
              <Button 
                variant="default" 
                size="sm" 
                className="font-headline rounded-full bg-destructive text-[10px] h-8 px-3" 
                suppressHydrationWarning
              >
                SOS
              </Button>
            }
          />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full h-10 w-10" suppressHydrationWarning>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="rounded-l-3xl p-0 overflow-hidden">
              <div className="bg-primary/5 p-6 border-b">
                <SheetHeader>
                  <SheetTitle className="font-headline text-left text-2xl flex items-center gap-2">
                    <MessageSquareHeart className="h-6 w-6 text-primary" />
                    MindSpace Menu
                  </SheetTitle>
                </SheetHeader>
              </div>
              <div className="p-6 flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-4 rounded-2xl px-5 py-4 text-lg font-medium transition-all active:scale-[0.98]',
                      pathname === item.href ? 'bg-primary/10 text-primary shadow-sm' : 'text-muted-foreground hover:bg-accent'
                    )}
                  >
                    <item.icon className="h-6 w-6" />
                    {item.name}
                  </Link>
                ))}
                <div className="mt-8 pt-8 border-t space-y-4">
                  <Button variant="outline" onClick={handleShare} className="w-full h-14 rounded-2xl font-headline gap-3 text-lg" suppressHydrationWarning>
                    <Globe className="h-6 w-6" />
                    Copy Demo Link
                  </Button>
                  <EmergencyDialog 
                    trigger={
                      <Button variant="default" className="w-full h-14 rounded-2xl font-headline bg-destructive hover:bg-destructive/90 text-lg shadow-xl shadow-destructive/20" suppressHydrationWarning>
                        Emergency Help
                      </Button>
                    }
                  />
                  {user ? (
                    <Button variant="outline" onClick={handleLogout} className="w-full h-14 rounded-2xl font-headline gap-3 text-lg" suppressHydrationWarning>
                      <LogOut className="h-6 w-6" />
                      Logout
                    </Button>
                  ) : (
                    <Link href="/auth" className="block">
                      <Button variant="outline" className="w-full h-14 rounded-2xl font-headline gap-3 text-lg" suppressHydrationWarning>
                        <Lock className="h-6 w-6" />
                        Sign In
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
