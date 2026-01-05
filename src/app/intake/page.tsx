'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { submitIntakeForm } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const services = [
    { id: "website_design", label: "Website Design & Development" },
    { id: "ecommerce", label: "E-commerce Store Setup" },
    { id: "seo", label: "Search Engine Optimization (SEO)" },
    { id: "branding", label: "Branding & Logo Design" },
    { id: "maintenance", label: "Website Maintenance" },
]

const formSchema = z.object({
  businessName: z.string().min(2, {
    message: "Business name must be at least 2 characters.",
  }),
  contactEmail: z.string().email({
    message: "Please enter a valid email address.",
  }),
  website: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  services: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one service.",
  }),
  inspirations: z.string().optional(),
  // File uploads are not directly validated with Zod on the client in this way,
  // but we define them in the schema for structure.
  logo: z.any().optional(),
  documents: z.any().optional(),
})

export default function IntakeFormPage() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            businessName: "",
            contactEmail: "",
            website: "",
            services: [],
            inspirations: "",
        },
    })
 
  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
            <Button variant="ghost" asChild className="mb-4">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
            <Card className="shadow-xl bg-background/80 backdrop-blur-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold font-headline">New Project Intake Form</CardTitle>
                    <CardDescription>Please provide the following details to get your project started.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form action={submitIntakeForm} className="space-y-12">
                        
                        {/* Business Information */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold font-headline text-primary">1. Business Information</h2>
                            <Separator/>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="businessName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Business Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Your Company LLC" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="contactEmail"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Contact Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="you@company.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        {/* Project Details */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold font-headline text-primary">2. Project Details</h2>
                            <Separator/>
                            <FormField
                                control={form.control}
                                name="services"
                                render={() => (
                                    <FormItem>
                                    <div className="mb-4">
                                        <FormLabel className="text-base">Services Required</FormLabel>
                                        <FormDescription>
                                        Select all that apply.
                                        </FormDescription>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {services.map((service) => (
                                        <FormField
                                        key={service.id}
                                        control={form.control}
                                        name="services"
                                        render={({ field }) => {
                                            return (
                                            <FormItem
                                                key={service.id}
                                                className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm bg-background/50"
                                            >
                                                <FormControl>
                                                <Checkbox
                                                    checked={field.value?.includes(service.id)}
                                                    onCheckedChange={(checked) => {
                                                    return checked
                                                        ? field.onChange([...field.value, service.id])
                                                        : field.onChange(
                                                            field.value?.filter(
                                                            (value) => value !== service.id
                                                            )
                                                        )
                                                    }}
                                                />
                                                </FormControl>
                                                <FormLabel className="font-normal">
                                                {service.label}
                                                </FormLabel>
                                            </FormItem>
                                            )
                                        }}
                                        />
                                    ))}
                                    </div>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="inspirations"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Inspirational Websites</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="List some websites you like the look and feel of (e.g., https://example.com)." {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        This helps us understand your desired aesthetic.
                                    </FormDescription>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                        </div>
                        
                        {/* File Uploads */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold font-headline text-primary">3. File Uploads</h2>
                            <Separator/>
                             <FormField
                                control={form.control}
                                name="logo"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Company Logo & Branding Assets</FormLabel>
                                    <FormControl>
                                        <Input type="file" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Upload your logo, brand guidelines, etc. (e.g., .png, .svg, .pdf)
                                    </FormDescription>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="documents"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Additional Documents</FormLabel>
                                    <FormControl>
                                        <Input type="file" {...field} />
                                    </FormControl>
                                     <FormDescription>
                                        Any other relevant documents (e.g., content, contracts).
                                    </FormDescription>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>


                        <Button type="submit" size="lg" className="w-full sm:w-auto">Submit Information</Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
