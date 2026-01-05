
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, UserPlus, Zap } from 'lucide-react'
import AppLogo from '@/components/app-logo'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'homepage-hero');
  const founderImage = PlaceHolderImages.find(p => p.id === 'founder-portrait');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
        <section className="container py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 items-start text-left">
               <div className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                <Zap className="inline-block mr-2" />
                Launching Projects, Faster than Light
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-white font-headline">
                Effortless Client Onboarding is Here
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 max-w-xl">
                Welcome to <span className="font-semibold text-primary">ZeniFlow</span>. The all-in-one platform to streamline client intake, track progress, and kickstart your web projects faster than ever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow duration-300">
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
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-primary/20">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover opacity-80"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 bg-secondary/50">
          <div className="container grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative w-full max-w-sm mx-auto aspect-square rounded-full overflow-hidden shadow-2xl shadow-primary/20 border-4 border-primary/50">
                {founderImage && (
                    <Image
                    src={founderImage.imageUrl}
                    alt={founderImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={founderImage.imageHint}
                    />
                )}
            </div>
            <div className="flex flex-col gap-6 items-start text-left">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary font-headline">
                    From the Founder
                </h2>
                <p className="text-lg text-foreground/80 border-l-4 border-primary pl-6 italic">
                    "I created ZeniFlow to solve a problem I faced every day: the chaotic and time-consuming process of onboarding new clients. My goal was to build a platform that is not only efficient but also a pleasure to use, allowing creators and agencies to focus on what they do best—delivering amazing work."
                </p>
                <div>
                    <p className="text-xl font-bold">Vuyo Mbanjwa</p>
                    <p className="text-md text-muted-foreground">Founder & CEO, ZeniFlow</p>
                </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40">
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
