"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Siren, Bot, Activity, ShieldAlert, MapPin, Ambulance } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { emergencyTriageAndGuidance, type EmergencyTriageAndGuidanceOutput } from "@/ai/flows/emergency-triage-and-guidance";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  situationDescription: z.string().min(10, "Please describe the situation in at least 10 characters."),
  medicalHistory: z.string().optional(),
});

export default function EmergencyPage() {
  const [result, setResult] = useState<EmergencyTriageAndGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<string>("");
  const [locationError, setLocationError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { situationDescription: "", medicalHistory: "" },
  });

  const handleGetLocation = () => {
    setLocationError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude}, ${longitude}`);
        },
        (err) => setLocationError(`Error getting location: ${err.message}`)
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await emergencyTriageAndGuidance({
        ...values,
        userLocation: location,
      });
      setResult(response);
    } catch (e) {
      setError("An error occurred during triage. Please try again or contact emergency services directly.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-destructive/10 rounded-full border border-destructive/20">
          <Siren className="w-6 h-6 text-destructive" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Emergency Triage</h1>
          <p className="text-muted-foreground">
            Get immediate AI-powered triage and first-aid instructions.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Emergency Input</CardTitle>
            <CardDescription>
              This is not a substitute for professional medical advice. If this is a life-threatening emergency, call your local emergency number immediately.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="situationDescription" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe the Situation</FormLabel>
                      <FormControl><Textarea placeholder="e.g., 'A person has collapsed and is not responding. They seem to be breathing.'" className="min-h-[120px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField control={form.control} name="medicalHistory" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Relevant Medical History (Optional)</FormLabel>
                      <FormControl><Textarea placeholder="e.g., 'History of heart disease, diabetic.'" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormItem>
                    <FormLabel>Location (Optional)</FormLabel>
                    <div className="flex gap-2">
                        <Input value={location} placeholder="Latitude, Longitude" readOnly/>
                        <Button type="button" variant="outline" onClick={handleGetLocation}><MapPin className="w-4 h-4 mr-2" /> Get</Button>
                    </div>
                    {locationError && <p className="text-sm font-medium text-destructive">{locationError}</p>}
                </FormItem>

                <Button type="submit" variant="destructive" disabled={isLoading} className="w-full">
                  {isLoading ? "Assessing..." : "Get Emergency Guidance"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <div className="p-3 bg-destructive/10 rounded-full">
                <Bot className="w-6 h-6 text-destructive"/>
             </div>
            <div className="flex-1">
               <CardTitle>AI Triage & Guidance</CardTitle>
               <CardDescription>Immediate actions based on your input.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading && ( <div className="space-y-2 pt-4"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-1/2" /></div> )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-amber-500" />Triage Assessment</h3>
                  <p className="text-muted-foreground">{result.triageAssessment}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><Activity className="w-5 h-5 text-accent" />First-Aid Instructions</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">{result.firstAidInstructions}</p>
                </div>
                {result.nearestHealthcareFacilities && (
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Ambulance className="w-5 h-5 text-primary" />Nearest Healthcare Facilities</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{result.nearestHealthcareFacilities}</p>
                  </div>
                )}
              </>
            )}
            {!isLoading && !result && !error && (
              <div className="text-center text-muted-foreground py-16">
                <Bot className="w-12 h-12 mx-auto mb-4 opacity-50"/>
                <p>Guidance will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
