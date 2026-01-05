import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowRight, UserCheck } from 'lucide-react'
import AppLogo from '@/components/app-logo'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="flex flex-col items-center justify-center space-y-6 text-center max-w-2xl">
        <div className="mb-4">
          <AppLogo />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary font-headline">
          Effortless Client Onboarding is Here
        </h1>
        <p className="text-lg md:text-xl text-foreground/80">
          Welcome to <span className="font-semibold text-primary">WebOnboard</span>. The all-in-one platform to streamline client intake, track progress, and kickstart your web projects faster than ever.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button asChild size="lg" className="font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Link href="/intake">
              <UserCheck className="mr-2" />
              Begin Onboarding
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/login">
              Admin Login
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
        <div className="pt-8">
            <Button variant="link" asChild>
                <Link href="/client/login">
                    Client Login
                </Link>
            </Button>
        </div>
      </div>
    </main>
  )
}
