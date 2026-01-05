import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, UserPlus } from 'lucide-react'
import AppLogo from '@/components/app-logo'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'homepage-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container h-14 flex items-center justify-between">
          <AppLogo />
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/client/login">Client Login</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Admin Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-12 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 items-start text-left">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary font-headline">
                Effortless Client Onboarding is Here
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 max-w-xl">
                Welcome to <span className="font-semibold text-primary">ZeniFlow</span>. The all-in-one platform to streamline client intake, track progress, and kickstart your web projects faster than ever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Link href="/client/signup">
                    <UserPlus className="mr-2" />
                    Get Started
                  </Link>
                </Button>
                 <Button asChild size="lg" variant="outline">
                    <Link href="/client/login">
                        Client Login
                        <ArrowRight className="ml-2" />
                    </Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t">
        <div className="container py-6 flex justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ZeniFlow. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
