"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Stethoscope, Bot, Activity, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { analyzeSymptoms, type AnalyzeSymptomsOutput } from "@/ai/flows/ai-symptom-analysis";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  symptoms: z.string().min(10, {
    message: "Please describe your symptoms in at least 10 characters.",
  }),
  language: z.string().min(1, { message: "Please select a language." }),
});

export default function SymptomAnalysisPage() {
  const [analysis, setAnalysis] = useState<AnalyzeSymptomsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: "",
      language: "English",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysis(null);
    setError(null);
    try {
      const result = await analyzeSymptoms(values);
      setAnalysis(result);
    } catch (e) {
      setError("An error occurred while analyzing symptoms. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }
  
  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
          <Stethoscope className="w-6 h-6 text-primary" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">AI Symptom Analysis</h1>
            <p className="text-muted-foreground">
              Describe your symptoms to get an AI-powered initial assessment and first-aid advice.
            </p>
        </div>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Symptom Checker</CardTitle>
            <CardDescription>This tool does not provide medical advice. Consult a doctor for any health concerns.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="symptoms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe your symptoms</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'I have a high fever, a sore throat, and a dry cough for the last two days.'"
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="language"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                        </FormControl>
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
                  {isLoading ? "Analyzing..." : "Analyze Symptoms"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="bg-card">
           <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <div className="p-3 bg-primary/10 rounded-full">
                <Bot className="w-6 h-6 text-primary"/>
             </div>
            <div className="flex-1">
               <CardTitle>AI Assessment</CardTitle>
               <CardDescription>Based on the symptoms you provided.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading && (
               <div className="space-y-2 pt-4">
                 <Skeleton className="h-4 w-3/4" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-1/2" />
               </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {analysis && (
              <>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-amber-500" />Risk Assessment</h3>
                  <p className="text-muted-foreground">{analysis.riskAssessment}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><Activity className="w-5 h-5 text-accent" />First-Aid Guidance</h3>
                  <p className="text-muted-foreground whitespace-pre-wrap">{analysis.firstAidGuidance}</p>
                </div>
              </>
            )}
            {!isLoading && !analysis && !error && (
              <div className="text-center text-muted-foreground py-16">
                  <Bot className="w-12 h-12 mx-auto mb-4 opacity-50"/>
                  <p>Your analysis will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
