import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Stethoscope, HeartPulse, Siren, Video, ArrowRight, Users } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome to MediConnect</h1>
        <p className="text-muted-foreground">Your centralized hub for managing health services.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Stethoscope className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">Symptom Analysis</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">
              Get an AI-powered initial assessment of your symptoms and first-aid guidance.
            </p>
          </CardContent>
          <CardContent>
             <Link href="/dashboard/symptom-analysis">
              <Button className="w-full">
                Start Analysis <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
             <div className="flex items-center gap-4">
              <HeartPulse className="w-8 h-8 text-accent" />
              <CardTitle className="font-headline">Personalized Health Tips</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">
              Receive health education and preventive care tips tailored to your lifestyle.
            </p>
          </CardContent>
          <CardContent>
             <Link href="/dashboard/health-tips">
              <Button className="w-full" variant="secondary">
                Get Tips <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col bg-destructive/10 border-destructive/50">
          <CardHeader>
             <div className="flex items-center gap-4">
              <Siren className="w-8 h-8 text-destructive" />
              <CardTitle className="font-headline text-destructive">Emergency Triage</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-destructive/80">
              In a critical situation? Get immediate AI-guided triage and first-aid instructions.
            </p>
          </CardContent>
          <CardContent>
            <Link href="/dashboard/emergency">
              <Button className="w-full" variant="destructive">
                Get Help Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-6 md:grid-cols-2">
           <Card>
               <CardHeader>
                   <CardTitle className="font-headline">Upcoming Appointments</CardTitle>
                   <p className="text-muted-foreground">Connect with specialists via video call.</p>
               </CardHeader>
               <CardContent className="flex flex-col items-center text-center gap-4 py-8">
                   <Video className="w-16 h-16 text-muted-foreground/30"/>
                   <p className="text-muted-foreground">You have no upcoming appointments.</p>
                   <Link href="/dashboard/telemedicine">
                       <Button>
                           Schedule a Consultation
                       </Button>
                   </Link>
               </CardContent>
           </Card>

           <Card>
               <CardHeader>
                   <CardTitle className="font-headline">Community Health</CardTitle>
                   <p className="text-muted-foreground">Tools for community health workers.</p>
               </CardHeader>
               <CardContent className="flex flex-col items-center text-center gap-4 py-8">
                   <Users className="w-16 h-16 text-muted-foreground/30"/>
                   <p className="text-muted-foreground">Access patient monitoring and schedules.</p>
                   <Link href="/dashboard/community-worker">
                       <Button variant="outline">
                           Open Dashboard
                       </Button>
                   </Link>
               </CardContent>
           </Card>
       </div>
    </div>
  );
}
