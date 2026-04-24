'use client';

import {useState, useRef, useEffect} from 'react';
import Navbar from '@/components/layout/Navbar';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {ScrollArea} from '@/components/ui/scroll-area';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {Badge} from '@/components/ui/badge';
import {Send, Sparkles, User, BrainCircuit, ExternalLink, RotateCcw, AlertTriangle, LifeBuoy, ShieldCheck, Landmark, Languages} from 'lucide-react';
import {aiChatbotCopingStrategies} from '@/ai/flows/ai-chatbot-coping-strategies';
import {aiChatbotProfessionalReferral} from '@/ai/flows/ai-chatbot-professional-referral';
import type {AiChatbotCopingStrategiesOutput} from '@/ai/flows/ai-chatbot-coping-strategies';
import {cn} from '@/lib/utils';
import {PlaceHolderImages} from '@/lib/placeholder-images';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'strategies' | 'referrals';
  data?: any;
  isCrisis?: boolean;
};

const LANGUAGES = [
  {id: 'English', label: 'English', flag: '🇬🇧'},
  {id: 'Hindi', label: 'हिंदी', flag: '🇮🇳'},
  {id: 'French', label: 'Français', flag: '🇫🇷'},
  {id: 'German', label: 'Deutsch', flag: '🇩🇪'},
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm Mindy. I'm grounded in the Mental Health Reference Book and MSDMA Disaster Resilience protocols. How can I support you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const aiAvatar = PlaceHolderImages.find(p => p.id === 'ai-avatar');
  const studentAvatar = PlaceHolderImages.find(p => p.id === 'student-avatar');

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text: string = input) => {
    const trimmedInput = text.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmedInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const copingPromise = aiChatbotCopingStrategies({
        feelings: trimmedInput,
        language: selectedLanguage
      });
      
      const referralPromise = trimmedInput.split(' ').length > 3
        ? aiChatbotProfessionalReferral(trimmedInput) 
        : Promise.resolve(null);

      const [copingResult, referralResult] = await Promise.all([copingPromise, referralPromise]);
      
      const assistantMessages: Message[] = [];

      if (copingResult.isCrisis) {
        assistantMessages.push({
          id: (Date.now() + 0.5).toString(),
          role: 'assistant',
          content: selectedLanguage === 'Hindi' 
            ? "मुझे आपके संदेश में संकट के संकेत मिले हैं। कृपया तुरंत सहायता लें।" 
            : "I've detected distress signals. Based on MSDMA safety protocols, please reach out to campus emergency services or a crisis hotline immediately.",
          isCrisis: true,
        });
      }

      assistantMessages.push({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: selectedLanguage === 'Hindi' 
          ? `मैंने आपके विवरण का विश्लेषण किया है। ${selectedLanguage} में आपकी रणनीतियां यहाँ दी गई हैं:`
          : `I've analyzed your situation against our datasets. Here are your strategies in ${selectedLanguage}:`,
        type: 'strategies',
        data: copingResult,
      });

      if (referralResult) {
        assistantMessages.push({
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: selectedLanguage === 'Hindi' 
            ? "आपकी आवश्यकताओं के लिए अधिक पेशेवर सहायता:"
            : "For further professional assistance tailored to your needs:",
          type: 'referrals',
          data: referralResult,
        });
      }

      setMessages((prev) => [...prev, ...assistantMessages]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: "I'm having trouble connecting to my datasets. If you're in an emergency, please use the 'Emergency Help' button above.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        role: 'assistant',
        content: "Resetting our conversation. How can I help you today?",
      },
    ]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto max-w-4xl flex-1 px-4 py-6 flex flex-col">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary shadow-inner">
            <BrainCircuit className="h-8 w-8" />
          </div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Mindy AI Support</h1>
          <p className="mt-2 text-muted-foreground max-w-md">
            Authoritative guidance for mental wellness and disaster resilience.
          </p>
          
          {/* Language Selection Button System */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {LANGUAGES.map((lang) => (
              <Button
                key={lang.id}
                variant={selectedLanguage === lang.id ? 'default' : 'outline'}
                size="sm"
                className={cn(
                  "rounded-full h-10 px-5 text-xs font-bold gap-2 transition-all",
                  selectedLanguage === lang.id ? "shadow-lg scale-105" : "bg-card"
                )}
                onClick={() => setSelectedLanguage(lang.id)}
                suppressHydrationWarning
              >
                <span className="text-base">{lang.flag}</span>
                {lang.label}
              </Button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-primary/5 text-primary border-primary/20 flex gap-1 items-center px-2 py-0.5">
              <ShieldCheck className="h-3 w-3" /> Mental Health Book
            </Badge>
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-secondary/5 text-secondary border-secondary/20 flex gap-1 items-center px-2 py-0.5">
              <Landmark className="h-3 w-3" /> MSDMA Protocol
            </Badge>
          </div>
        </div>

        <Card className="flex flex-1 flex-col shadow-xl overflow-hidden border-primary/10 bg-card/95 backdrop-blur-md min-h-[500px]">
          <CardHeader className="border-b bg-muted/20 py-4 px-6 flex flex-row items-center justify-between space-y-0">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src={aiAvatar?.imageUrl} data-ai-hint="ai avatar" />
                <AvatarFallback className="bg-primary text-primary-foreground"><BrainCircuit /></AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-bold">Mindy</CardTitle>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1 font-medium">
                   <Languages className="h-3 w-3 text-primary" /> Active: {selectedLanguage}
                </p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={resetChat} 
              className="h-8 rounded-full text-xs gap-2"
              suppressHydrationWarning
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </CardHeader>

          <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea ref={scrollAreaRef} className="h-full p-4 md:p-6">
              <div className="space-y-6 pb-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      'flex w-full gap-3',
                      message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    )}
                  >
                    <Avatar className={cn('h-8 w-8 border shrink-0', message.role === 'assistant' ? 'bg-primary/10' : 'bg-secondary/10')}>
                      <AvatarImage 
                        src={message.role === 'assistant' ? aiAvatar?.imageUrl : studentAvatar?.imageUrl} 
                      />
                      <AvatarFallback>
                        {message.role === 'assistant' ? <BrainCircuit className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        'flex max-w-[85%] flex-col gap-3 rounded-2xl p-4 text-sm leading-relaxed',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-none'
                          : 'bg-muted/30 border rounded-tl-none',
                        message.isCrisis && 'border-red-200 bg-red-50 text-red-900'
                      )}
                    >
                      {message.isCrisis && (
                        <div className="flex items-center gap-1.5 mb-1 text-red-600 font-bold uppercase tracking-tight text-[10px]">
                          <AlertTriangle className="h-3 w-3" /> Priority Response
                        </div>
                      )}
                      
                      <div className="whitespace-pre-wrap">{message.content}</div>

                      {message.type === 'strategies' && message.data && (
                        <div className="mt-4 space-y-3">
                          <Badge variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30 border-none px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                            Personalized Strategies
                          </Badge>
                          <div className="grid gap-2">
                            {(message.data as AiChatbotCopingStrategiesOutput).copingStrategies.map((strategy, idx) => (
                              <div key={idx} className="flex items-start gap-3 rounded-xl bg-card border border-primary/5 p-4 shadow-sm hover:border-primary/20 transition-all">
                                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-black text-primary">
                                  {idx + 1}
                                </div>
                                <span className="font-medium text-foreground">{strategy}</span>
                              </div>
                            ))}
                          </div>
                          <div className="rounded-xl bg-secondary/10 p-4 border border-secondary/10">
                            <p className="font-bold text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1.5 text-secondary">
                              <LifeBuoy className="h-3 w-3" /> Recommendations:
                            </p>
                            <p className="text-sm leading-relaxed text-secondary-foreground opacity-90">{(message.data as AiChatbotCopingStrategiesOutput).referrals}</p>
                          </div>
                        </div>
                      )}

                      {message.type === 'referrals' && message.data && (
                        <div className="mt-5 space-y-4">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Professional Referrals</p>
                          <div className="grid gap-3">
                            {(message.data as any).referrals.map((ref: any, idx: number) => (
                              <div key={idx} className="rounded-xl border border-primary/10 bg-card p-4 shadow-sm hover:shadow-md transition-all">
                                <div className="flex items-center justify-between mb-2">
                                  <Badge variant="outline" className="text-[9px] font-bold uppercase text-primary border-primary/30">{ref.type}</Badge>
                                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                                </div>
                                <h4 className="font-bold text-primary text-sm mb-1">{ref.name}</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed">{ref.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8 bg-primary/10 border">
                      <AvatarFallback className="text-primary"><BrainCircuit className="h-4 w-4 animate-pulse" /></AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2 p-4 rounded-2xl bg-muted/30 border rounded-tl-none">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce"></span>
                      </div>
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">
                        Grounding in authoritative datasets...
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="border-t p-4 md:p-6 bg-muted/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex w-full gap-3"
            >
              <Input
                placeholder={`Type in ${selectedLanguage}...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-2xl px-6 bg-background border-primary/20 focus-visible:ring-primary shadow-inner h-12"
                suppressHydrationWarning
              />
              <Button 
                type="submit" 
                disabled={!input.trim() || isLoading} 
                className="rounded-2xl h-12 px-6 shadow-lg transition-transform active:scale-95"
                suppressHydrationWarning
              >
                <Send className="h-4 w-4 mr-2" />
                <span className="font-headline font-bold">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
        
        <p className="mt-6 text-[10px] text-center text-muted-foreground max-w-lg mx-auto">
          Mindy is an AI grounded in the Mental Health Book and MSDMA protocols. 
          For immediate life-threatening emergencies, please contact local emergency services immediately.
        </p>
      </main>
    </div>
  );
}
