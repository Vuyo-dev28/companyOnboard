import AppLogo from '@/components/app-logo'
import { UserNav } from '@/components/dashboard/user-nav'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/client/dashboard">
            <AppLogo />
        </Link>
        <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
                <Link href="/">Log out</Link>
            </Button>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
        {children}
      </main>
    </div>
  )
}
