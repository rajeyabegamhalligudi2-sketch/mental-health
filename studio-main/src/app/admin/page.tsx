'use client';

import Navbar from '@/components/layout/Navbar';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  Activity,
  CalendarCheck,
  TrendingUp,
  Download,
  AlertCircle,
  FileText,
} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Badge} from '@/components/ui/badge';

const usageData = [
  {name: 'Mon', visits: 400},
  {name: 'Tue', visits: 300},
  {name: 'Wed', visits: 600},
  {name: 'Thu', visits: 800},
  {name: 'Fri', visits: 500},
  {name: 'Sat', visits: 200},
  {name: 'Sun', visits: 150},
];

const topicData = [
  {name: 'Academic Stress', value: 45},
  {name: 'Anxiety', value: 25},
  {name: 'Depression', value: 15},
  {name: 'Relationships', value: 15},
];

const COLORS = ['#48AEC0', '#7596DB', '#82ca9d', '#ffc658'];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Navbar />
      <main className="container mx-auto max-w-7xl flex-1 px-4 py-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">Admin Analytics Dashboard</h1>
            <p className="text-muted-foreground mt-1">Real-time anonymous data on campus mental health trends.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" /> Export Report
            </Button>
            <Button size="sm" className="gap-2">
              <TrendingUp className="h-4 w-4" /> Generate Insights
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users Today</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-xs text-muted-foreground">+12% from yesterday</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Chat Sessions</CardTitle>
              <Activity className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">Average 8.5 min duration</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bookings Made</CardTitle>
              <CalendarCheck className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">56</div>
              <p className="text-xs text-muted-foreground">94% confidential rating</p>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent Referrals</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Sent to emergency services</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2 shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline">Usage Intensity</CardTitle>
              <CardDescription>Daily app visits over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    />
                    <Bar dataKey="visits" fill="#48AEC0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline">Top AI Chat Topics</CardTitle>
              <CardDescription>Anonymized user discussion categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={topicData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {topicData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {topicData.map((item, i) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{backgroundColor: COLORS[i]}} />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 shadow-sm border-l-4 border-l-secondary">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Intervention Planning</CardTitle>
                <CardDescription>Recommendations based on current data trends</CardDescription>
              </div>
              <FileText className="h-6 w-6 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                  <h4 className="font-bold text-secondary mb-2">Trend Detected</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Visits peaking on Thursdays. Correlation found with mid-term exam schedules.
                  </p>
                  <Badge variant="outline" className="text-secondary border-secondary">High Priority</Badge>
                </div>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <h4 className="font-bold text-primary mb-2">Resource Gap</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    High engagement with 'Sleep' resources. Consider hosting an on-campus workshop.
                  </p>
                  <Badge variant="outline" className="text-primary border-primary">Planned</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted border">
                  <h4 className="font-bold mb-2">Forum Insight</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Consistent peer support in 'Grad School Life' threads. Recruit more specialized volunteers.
                  </p>
                  <Badge variant="outline">Analyzing</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
