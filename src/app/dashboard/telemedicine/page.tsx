import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Video } from 'lucide-react';
import Image from "next/image";

const doctors = [
  { name: 'Dr. Anjali Sharma', specialty: 'Cardiologist', id: 1 },
  { name: 'Dr. Vikram Singh', specialty: 'Neurologist', id: 2 },
  { name: 'Dr. Priya Das', specialty: 'Pediatrician', id: 3 },
  { name: 'Dr. Rohan Mehta', specialty: 'Dermatologist', id: 4 },
  { name: 'Dr. Aisha Khan', specialty: 'Gynecologist', id: 5 },
  { name: 'Dr. Sameer Joshi', specialty: 'Orthopedist', id: 6 },
];

export default function TelemedicinePage() {
  return (
    <div className="space-y-8">
       <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
          <Video className="w-6 h-6 text-primary" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Telemedicine</h1>
            <p className="text-muted-foreground">
              Schedule and manage video consultations with our specialists.
            </p>
        </div>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctors.map((doctor, index) => (
          <Card key={doctor.id} className="text-center">
            <CardContent className="pt-6 flex flex-col items-center gap-4">
              <Avatar className="w-24 h-24 border-2 border-primary">
                 <Image src={`https://picsum.photos/id/${doctor.id * 12}/100/100`} alt={doctor.name} width={100} height={100} data-ai-hint="person doctor" className="object-cover"/>
                 <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-headline">{doctor.name}</CardTitle>
                <CardDescription>{doctor.specialty}</CardDescription>
              </div>
              <Button className="w-full">Schedule Consultation</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
