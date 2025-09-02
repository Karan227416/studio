"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Siren, Bot, Activity, ShieldAlert, MapPin, Ambulance, UserPlus, Pencil, Phone, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { emergencyTriageAndGuidance, type EmergencyTriageAndGuidanceOutput } from "@/ai/flows/emergency-triage-and-guidance";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const triageFormSchema = z.object({
  situationDescription: z.string().min(10, "Please describe the situation in at least 10 characters."),
  medicalHistory: z.string().optional(),
});

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required."),
  phone: z.string().min(10, "Please enter a valid phone number."),
});

type Contact = {
  id: number;
  name: string;
  phone: string;
};

export default function EmergencyPage() {
  const [result, setResult] = useState<EmergencyTriageAndGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<string>("");
  const [locationError, setLocationError] = useState<string | null>(null);

  const [contacts, setContacts] = useState<Contact[]>([
      { id: 1, name: "Spouse", phone: "+91 9876543210" },
      { id: 2, name: "Daughter", phone: "+91 8765432109" },
  ]);
  const [isContactDialogOpen, setContactDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const triageForm = useForm<z.infer<typeof triageFormSchema>>({
    resolver: zodResolver(triageFormSchema),
    defaultValues: { situationDescription: "", medicalHistory: "" },
  });
  
  const contactForm = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "" },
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

  async function onTriageSubmit(values: z.infer<typeof triageFormSchema>) {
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

  const openAddContactDialog = () => {
    setEditingContact(null);
    contactForm.reset({ name: "", phone: "" });
    setContactDialogOpen(true);
  }

  const openEditContactDialog = (contact: Contact) => {
    setEditingContact(contact);
    contactForm.reset(contact);
    setContactDialogOpen(true);
  }

  const onContactSubmit = (values: z.infer<typeof contactFormSchema>) => {
    if (editingContact) {
      setContacts(contacts.map(c => c.id === editingContact.id ? { ...c, ...values } : c));
    } else {
      setContacts([...contacts, { ...values, id: Date.now() }]);
    }
    setContactDialogOpen(false);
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
        <div className="space-y-8">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Emergency Input</CardTitle>
              <CardDescription>
                This is not a substitute for professional medical advice. If this is a life-threatening emergency, call your local emergency number immediately.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...triageForm}>
                <form onSubmit={triageForm.handleSubmit(onTriageSubmit)} className="space-y-6">
                  <FormField control={triageForm.control} name="situationDescription" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Describe the Situation</FormLabel>
                        <FormControl><Textarea placeholder="e.g., 'A person has collapsed and is not responding. They seem to be breathing.'" className="min-h-[120px]" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={triageForm.control} name="medicalHistory" render={({ field }) => (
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

          <Card>
             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div>
                    <CardTitle>Emergency Contacts</CardTitle>
                    <CardDescription>Your trusted contacts for emergency situations.</CardDescription>
                </div>
                <Button size="icon" variant="outline" onClick={openAddContactDialog}>
                    <UserPlus className="h-4 w-4" />
                    <span className="sr-only">Add Contact</span>
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {contacts.map(contact => (
                    <div key={contact.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-primary/10 rounded-full">
                               <User className="w-5 h-5 text-primary"/>
                           </div>
                           <div>
                                <p className="font-semibold">{contact.name}</p>
                                <p className="text-sm text-muted-foreground">{contact.phone}</p>
                           </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => openEditContactDialog(contact)}>
                            <Pencil className="w-4 h-4"/>
                            <span className="sr-only">Edit Contact</span>
                        </Button>
                    </div>
                ))}
                {contacts.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No contacts added yet.</p>
                )}
            </CardContent>
          </Card>
        </div>
        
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

       <Dialog open={isContactDialogOpen} onOpenChange={setContactDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <Form {...contactForm}>
             <form onSubmit={contactForm.handleSubmit(onContactSubmit)}>
              <DialogHeader>
                <DialogTitle>{editingContact ? 'Edit Contact' : 'Add New Contact'}</DialogTitle>
                <DialogDescription>
                  {editingContact ? 'Update the details for your emergency contact.' : 'Add a new person to your emergency contacts list.'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <FormField control={contactForm.control} name="name" render={({ field }) => (
                  <FormItem className="grid grid-cols-4 items-center gap-4">
                    <FormLabel className="text-right">Name</FormLabel>
                    <FormControl>
                        <Input className="col-span-3" {...field} />
                    </FormControl>
                     <FormMessage className="col-start-2 col-span-3" />
                  </FormItem>
                )} />
                 <FormField control={contactForm.control} name="phone" render={({ field }) => (
                  <FormItem className="grid grid-cols-4 items-center gap-4">
                    <FormLabel className="text-right">Phone</FormLabel>
                    <FormControl>
                        <Input className="col-span-3" {...field} />
                    </FormControl>
                    <FormMessage className="col-start-2 col-span-3" />
                  </FormItem>
                )} />
              </div>
              <DialogFooter>
                <Button type="submit">{editingContact ? 'Save Changes' : 'Add Contact'}</Button>
              </DialogFooter>
              </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
