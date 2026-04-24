
'use client';

import {useState, useEffect} from 'react';
import Navbar from '@/components/layout/Navbar';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {Calendar} from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {Badge} from '@/components/ui/badge';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {
  CalendarDays,
  Clock,
  User,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Lock,
  Loader2,
} from 'lucide-react';
import {cn} from '@/lib/utils';
import {useToast} from '@/hooks/use-toast';
import {PlaceHolderImages} from '@/lib/placeholder-images';

const counselors = [
  {id: '1', name: 'Dr. Sarah Mitchell', specialty: 'Anxiety & Academic Stress', availability: 'Tue, Wed, Fri', imageId: 'counselor-sarah'},
  {id: '2', name: 'Mark Thompson, LCSW', specialty: 'Depression & Relationship Support', availability: 'Mon, Thu', imageId: 'counselor-mark'},
  {id: '3', name: 'Dr. Anita Desai', specialty: 'Cultural Adjustment & Mindfulness', availability: 'Mon-Fri', imageId: 'counselor-anita'},
];

const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

export default function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedCounselor, setSelectedCounselor] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [isBooked, setIsBooked] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [mounted, setMounted] = useState(false);
  const {toast} = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleBooking = () => {
    if (date && selectedCounselor && selectedSlot) {
      setIsBooking(true);
      
      setTimeout(() => {
        setIsBooking(false);
        setIsBooked(true);
        toast({
          title: "Booking Successful",
          description: "Your confidential appointment has been scheduled.",
        });
      }, 1500);
    }
  };

  if (!mounted) return null;

  if (isBooked) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="container mx-auto max-w-2xl flex-1 px-4 py-20 flex flex-col items-center justify-center text-center">
          <div className="mb-6 rounded-full bg-green-100 p-4 text-green-600">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="font-headline text-3xl font-bold mb-4">Appointment Confirmed</h1>
          <p className="text-muted-foreground mb-8">
            Your confidential session has been scheduled. You'll receive a private confirmation in your student portal.
          </p>
          <Card className="w-full bg-white text-left p-6 shadow-sm border-l-4 border-l-primary mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Date</p>
                <p className="font-medium">{date?.toLocaleDateString(undefined, {weekday: 'long', month: 'long', day: 'numeric'})}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Time</p>
                <p className="font-medium">{selectedSlot}</p>
              </div>
              <div className="col-span-2 border-t pt-4">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Counselor</p>
                <p className="font-medium">{counselors.find(c => c.id === selectedCounselor)?.name}</p>
              </div>
            </div>
          </Card>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setIsBooked(false)}>New Booking</Button>
            <Button asChild><a href="/">Back Home</a></Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto max-w-5xl flex-1 px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Confidential Booking System</h1>
          <div className="mt-3 flex items-center justify-center gap-2 text-muted-foreground">
            <Lock className="h-4 w-4 text-primary" />
            <p>Secure & Private Scheduling with On-Campus Counsellors</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-xl">
                  <User className="h-5 w-5 text-primary" />
                  1. Select a Professional
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
                  {counselors.map((c) => {
                    const img = PlaceHolderImages.find(p => p.id === c.imageId);
                    return (
                      <div
                        key={c.id}
                        onClick={() => setSelectedCounselor(c.id)}
                        className={cn(
                          "cursor-pointer rounded-xl border p-4 transition-all hover:bg-accent/50",
                          selectedCounselor === c.id ? "bg-primary/5 border-primary shadow-sm" : "bg-card"
                        )}
                      >
                        <Avatar className="h-16 w-16 mb-3 mx-auto shadow-sm border">
                          <AvatarImage src={img?.imageUrl} data-ai-hint={img?.imageHint || "portrait"} />
                          <AvatarFallback>{c.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="text-center">
                          <h4 className="font-bold text-sm">{c.name}</h4>
                          <p className="text-[10px] text-muted-foreground mt-1 mb-2 line-clamp-1">{c.specialty}</p>
                          <Badge variant="secondary" className="text-[9px] py-0">{c.availability}</Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-xl">
                  <CalendarDays className="h-5 w-5 text-primary" />
                  2. Pick Date & Time
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-8">
                <div>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border mx-auto"
                  />
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    Available Slots
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedSlot === slot ? "default" : "outline"}
                        className="rounded-full text-xs"
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                  <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-2">
                    <div className="flex items-center gap-2 text-primary">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Confidentiality Guarantee</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      All sessions are private. Your booking will not appear on official academic records.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24 shadow-md overflow-hidden">
              <div className="bg-primary px-6 py-4 text-primary-foreground">
                <h3 className="font-headline font-bold">Booking Summary</h3>
              </div>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">Professional</span>
                    <span className="text-sm font-medium">
                      {counselors.find(c => c.id === selectedCounselor)?.name || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <span className="text-sm font-medium">
                      {date ? date.toLocaleDateString() : 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">Time</span>
                    <span className="text-sm font-medium">{selectedSlot || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Location</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-primary" />
                      <span className="text-sm font-medium">Campus Wellness Center</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Select>
                    <SelectTrigger className="text-xs">
                      <SelectValue placeholder="Session Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in-person">In-Person Session</SelectItem>
                      <SelectItem value="virtual">Virtual Video Call</SelectItem>
                      <SelectItem value="voice">Voice Call Only</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-[10px] text-muted-foreground text-center italic">
                    You can change your session type up to 2 hours before the appointment.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 p-6">
                <Button 
                  className="w-full font-headline" 
                  disabled={!date || !selectedCounselor || !selectedSlot || isBooking}
                  onClick={handleBooking}
                >
                  {isBooking ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Securing Appointment...
                    </>
                  ) : (
                    "Confirm Confidential Booking"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
