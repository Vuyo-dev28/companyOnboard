import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function IntakeSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg text-center shadow-2xl bg-background/80 backdrop-blur-lg">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <h1 className="text-3xl font-bold font-headline">Thank You!</h1>
          <p className="text-muted-foreground text-lg">
            Your information has been successfully submitted. We will review it and get back to you shortly to discuss the next steps.
          </p>
          <Button asChild className="mt-6" size="lg">
            <Link href="/">Return to Homepage</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
