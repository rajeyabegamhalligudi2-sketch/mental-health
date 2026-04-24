'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter as DialogFooterUI
} from "@/components/ui/dialog";
import {
  MessageSquare,
  Search,
  PlusCircle,
  ShieldCheck,
  TrendingUp,
  ThumbsUp,
  Share2,
  Clock,
  BookOpen,
  Info,
  Loader2,
  AlertCircle,
  Lock
} from 'lucide-react';
import { useCollection, useFirebase, useUser, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { WELLNESS_GLOSSARY } from '@/lib/glossary';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ForumPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [glossarySearch, setGlossarySearch] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const { firestore } = useFirebase();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // Allow reading even if user is not signed in (Security rules must be updated accordingly)
    return query(collection(firestore, 'forumPosts'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: posts, isLoading } = useCollection(postsQuery);

  const handleCreatePost = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "Please sign in to participate in the community discussions.",
      });
      return;
    }

    if (!newPostTitle || !newPostContent || !firestore) return;

    setIsPosting(true);
    const postData = {
      title: newPostTitle,
      content: newPostContent,
      authorId: user.uid,
      authorName: user.displayName || user.email?.split('@')[0] || 'Anonymous',
      authorAvatar: user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`,
      createdAt: serverTimestamp(),
      isModerated: false,
      likes: 0,
      replies: 0,
      category: 'General Discussion'
    };

    const colRef = collection(firestore, 'forumPosts');
    addDocumentNonBlocking(colRef, postData);

    setTimeout(() => {
      setIsPosting(false);
      setIsDialogOpen(false);
      setNewPostTitle('');
      setNewPostContent('');
      toast({
        title: "Post Created",
        description: "Your discussion has been shared with the community.",
      });
    }, 1000);
  };

  const filteredPosts = posts?.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.content.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const filteredGlossary = WELLNESS_GLOSSARY.filter(item => 
    item.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.definition.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto max-w-7xl flex-1 px-4 py-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Peer Support Forum</h1>
            <div className="flex items-center gap-2 text-sm text-primary font-medium">
              <ShieldCheck className="h-4 w-4" />
              Moderated by trained student volunteers
            </div>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full gap-2 font-headline" suppressHydrationWarning>
                <PlusCircle className="h-4 w-4" /> Start Discussion
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] rounded-2xl">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">New Discussion</DialogTitle>
                <DialogDescription>
                  Share your thoughts or ask for support. Keep it supportive and anonymous if preferred.
                </DialogDescription>
              </DialogHeader>
              
              {!user ? (
                <div className="py-8 text-center space-y-4">
                   <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                     <Lock className="h-6 w-6 text-primary" />
                   </div>
                   <h3 className="font-bold">Sign In Required</h3>
                   <p className="text-sm text-muted-foreground">You must be signed in to create a post.</p>
                   <Button asChild className="w-full rounded-xl" suppressHydrationWarning>
                     <Link href="/auth">Sign In to Post</Link>
                   </Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Input 
                        placeholder="Discussion Title" 
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                        className="rounded-xl"
                        suppressHydrationWarning
                      />
                    </div>
                    <div className="space-y-2">
                      <Textarea 
                        placeholder="What's on your mind?" 
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        className="rounded-xl min-h-[150px]"
                        suppressHydrationWarning
                      />
                    </div>
                  </div>
                  <DialogFooterUI>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isPosting} suppressHydrationWarning>Cancel</Button>
                    <Button onClick={handleCreatePost} disabled={isPosting || !newPostTitle || !newPostContent} suppressHydrationWarning>
                      {isPosting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      Post Discussion
                    </Button>
                  </DialogFooterUI>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar: Glossary & Topics */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-sm border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Wellness Glossary
                </CardTitle>
                <CardDescription className="text-[10px]">Detailed explanations for keywords</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative mb-2">
                   <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                   <Input 
                    placeholder="Search terms..." 
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    className="h-7 pl-7 text-xs rounded-lg" 
                    suppressHydrationWarning
                   />
                </div>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredGlossary.map((item) => (
                    <div key={item.term} className="group space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">{item.term}</span>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 h-4 border-primary/20 text-primary">{item.category}</Badge>
                      </div>
                      <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Safe Space Rules
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs space-y-3 text-muted-foreground leading-relaxed">
                  <li className="flex gap-2">
                    <div className="mt-1 h-1 w-1 rounded-full bg-primary shrink-0" />
                    Be kind and empathetic.
                  </li>
                  <li className="flex gap-2">
                    <div className="mt-1 h-1 w-1 rounded-full bg-primary shrink-0" />
                    Respect community privacy.
                  </li>
                  <li className="flex gap-2">
                    <div className="mt-1 h-1 w-1 rounded-full bg-primary shrink-0" />
                    Flag harmful content.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-3 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search discussions..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl bg-card" 
                suppressHydrationWarning
              />
            </div>

            <div className="space-y-4">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-muted-foreground animate-pulse">Loading peer discussions...</p>
                </div>
              ) : filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <Card key={post.id} className="transition-all hover:border-primary/40 hover:shadow-md overflow-hidden bg-card/50 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 border shadow-sm">
                            <AvatarImage src={post.authorAvatar} />
                            <AvatarFallback className="text-[10px] bg-primary/10">{post.authorName?.[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-medium text-muted-foreground">{post.authorName}</span>
                          <span className="text-xs text-muted-foreground/60">•</span>
                          <span className="text-xs text-muted-foreground/60 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> 
                            {post.createdAt ? new Date(post.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-[10px] font-bold text-primary border-primary/20">
                          {post.category}
                        </Badge>
                      </div>
                      <CardTitle className="font-headline text-xl hover:text-primary cursor-pointer transition-colors">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-3">
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {post.content}
                      </p>
                    </CardContent>
                    <CardFooter className="px-6 py-4 border-t bg-muted/5 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
                          <MessageSquare className="h-4 w-4" /> {post.replies || 0} Replies
                        </button>
                        <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-pink-500 transition-colors">
                          <ThumbsUp className="h-4 w-4" /> {post.likes || 0}
                        </button>
                      </div>
                      <button className="text-muted-foreground hover:text-primary transition-colors">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <div className="text-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-muted">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <h3 className="text-lg font-bold">No discussions found</h3>
                  <p className="text-muted-foreground text-sm">Be the first to share your thoughts with the community.</p>
                  <Button variant="link" className="mt-4" onClick={() => setIsDialogOpen(true)} suppressHydrationWarning>Start a Discussion</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}