import { signup } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import AppLogo from '@/components/app-logo';

export default function ClientSignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-background to-secondary/50 -z-10" />
      <Card className="w-full max-w-sm shadow-2xl shadow-primary/10 border-border/50 bg-background/80 backdrop-blur-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
             <AppLogo />
          </div>
          <CardTitle className="text-2xl font-bold">Create a Client Account</CardTitle>
          <CardDescription>Enter your details to register.</CardDescription>
        </CardHeader>
        <form action={signup}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="client@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">Sign Up</Button>
            <div className="text-sm text-center text-muted-foreground">
                Already have an account?{' '}
                <Button variant="link" size="sm" asChild className="p-0 h-auto">
                    <Link href="/client/login">Log in</Link>
                </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
