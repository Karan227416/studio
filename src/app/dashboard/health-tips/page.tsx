"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { HeartPulse, Bot, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getPersonalizedHealthTips, type PersonalizedHealthTipsOutput } from "@/ai/flows/ai-personalized-health-tips";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  age: z.coerce.number().min(1, "Age must be a positive number.").max(120),
  gender: z.string().min(1, "Please select a gender."),
  lifestyle: z.string().min(10, "Please describe your lifestyle in at least 10 characters."),
  healthConcerns: z.string().min(10, "Please describe your health concerns in at least 10 characters."),
  indianLanguage: z.string().min(1, "Please select a language."),
});

export default function HealthTipsPage() {
  const [tips, setTips] = useState<PersonalizedHealthTipsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 30,
      gender: "Male",
      lifestyle: "",
      healthConcerns: "",
      indianLanguage: "English",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTips(null);
    setError(null);
    try {
      const result = await getPersonalizedHealthTips(values);
      setTips(result);
    } catch (e) {
      setError("An error occurred while generating tips. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-accent/10 rounded-full border border-accent/20">
          <HeartPulse className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Personalized Health Tips</h1>
          <p className="text-muted-foreground">
            Get AI-generated health education and preventive care tips tailored to you.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Provide some details to personalize your health tips.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="age" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="gender" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField control={form.control} name="lifestyle" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lifestyle</FormLabel>
                      <FormControl><Textarea placeholder="e.g., 'Sedentary office job, exercise 2 times a week, balanced diet.'" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField control={form.control} name="healthConcerns" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Health Concerns</FormLabel>
                      <FormControl><Textarea placeholder="e.g., 'High blood pressure, occasional stress and anxiety.'" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField control={form.control} name="indianLanguage" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select language" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Hindi">Hindi</SelectItem>
                          <SelectItem value="Bengali">Bengali</SelectItem>
                          <SelectItem value="Tamil">Tamil</SelectItem>
                          <SelectItem value="Telugu">Telugu</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? "Generating..." : "Get My Health Tips"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
           <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <div className="p-3 bg-accent/10 rounded-full">
                <Bot className="w-6 h-6 text-accent"/>
             </div>
            <div className="flex-1">
               <CardTitle>Your Personalized Tips</CardTitle>
               <CardDescription>AI-powered advice for a healthier you.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading && (
               <div className="space-y-2 pt-4">
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-4/5" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-1/2" />
               </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {tips && (
              <div className="space-y-4">
                 <h3 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-yellow-500" />Health & Preventive Care Tips</h3>
                 <p className="text-muted-foreground whitespace-pre-wrap">{tips.healthTips}</p>
              </div>
            )}
            {!isLoading && !tips && !error && (
              <div className="text-center text-muted-foreground py-16">
                  <Bot className="w-12 h-12 mx-auto mb-4 opacity-50"/>
                  <p>Your health tips will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
