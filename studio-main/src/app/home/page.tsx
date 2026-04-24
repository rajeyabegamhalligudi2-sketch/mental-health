'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';
import Navbar from '@/components/layout/Navbar';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {
  MessageSquareHeart,
  Calendar,
  BookOpen,
  Users,
  ShieldCheck,
  Heart,
  BrainCircuit,
  Globe,
  Phone,
} from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-wellness');
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary/5 py-16 md:py-24">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Secure & Confidential Support
                </div>
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                  Mental Wellness Designed for <span className="text-primary">Campus Life</span>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                  MindSpace provides students with immediate AI support, confidential counseling bookings, 
                  and a safe space to grow together.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" className="font-headline text-lg rounded-xl" asChild suppressHydrationWarning>
                    <Link href="/chat">Get Immediate Support</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="font-headline text-lg rounded-xl" asChild suppressHydrationWarning>
                    <Link href="/resources">Explore Resources</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-secondary/10 blur-2xl" />
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={1200}
                    height={600}
                    className="relative rounded-2xl border bg-card object-cover shadow-2xl transition-all hover:scale-[1.01]"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Support Pillars</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-lg">
                Comprehensive digital tools built to address the unique challenges of higher education.
              </p>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="transition-all hover:shadow-md hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">AI First-Aid</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    24/7 interactive chatbot offering immediate coping strategies and professional referrals.
                  </CardDescription>
                  <Button variant="link" className="mt-4 px-0 text-primary" asChild suppressHydrationWarning>
                    <Link href="/chat">Chat Now →</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="transition-all hover:shadow-md hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">Confidential Booking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    Secure interface to schedule sessions with certified on-campus counsellors privately.
                  </CardDescription>
                  <Button variant="link" className="mt-4 px-0 text-secondary" asChild suppressHydrationWarning>
                    <Link href="/booking">Schedule Session →</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="transition-all hover:shadow-md hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-foreground/10 text-accent-foreground">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">Resource Hub</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    Library of videos, audio, and guides adapted to local cultural contexts and regional languages.
                  </CardDescription>
                  <Button variant="link" className="mt-4 px-0 text-accent-foreground" asChild suppressHydrationWarning>
                    <Link href="/resources">Browse Hub →</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="transition-all hover:shadow-md hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600">
                    <Users className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">Peer Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    Moderated online platform for students to foster a safe, constructive peer environment.
                  </CardDescription>
                  <Button variant="link" className="mt-4 px-0 text-orange-600" asChild suppressHydrationWarning>
                    <Link href="/forum">Join Forum →</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quick Help CTA */}
        <section className="py-16 bg-secondary/5">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm mb-6">
              <Heart className="h-8 w-8 text-primary fill-primary/20" />
            </div>
            <h2 className="font-headline text-3xl font-bold mb-4">You're Not Alone</h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground mb-8 text-lg">
              Access support whenever you need it. Whether you're feeling stressed about exams or need someone to talk to, we're here for you.
            </p>
            <Button size="lg" className="rounded-full px-12" asChild suppressHydrationWarning>
              <Link href="/chat">Talk to Mindy AI</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-white">
        <div className="container mx-auto px-4 grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/home" className="flex items-center gap-2 mb-4">
              <span className="font-headline text-xl font-bold tracking-tight text-primary">
                MindSpace <span className="text-secondary">Connect</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              An initiative to foster mental well-being across higher education campuses. 
              Confidential, inclusive, and always available.
            </p>
            <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border inline-block">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Access & Support</p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="font-mono">http://localhost:9002</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Phone className="h-4 w-4 text-destructive" />
                  <span className="font-bold">SOS: 102 | 94191-23456</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-headline">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/chat" className="hover:text-primary">AI Chatbot</Link></li>
              <li><Link href="/booking" className="hover:text-primary">Book Counselor</Link></li>
              <li><Link href="/resources" className="hover:text-primary">Wellness Hub</Link></li>
              <li><Link href="/forum" className="hover:text-primary">Peer Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-headline">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Emergency Contacts</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Use</Link></li>
              <li><Link href="/admin" className="hover:text-primary">Admin Access</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          © {currentYear || '2025'} MindSpace. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
