import OnboardingProgress from "@/components/client/onboarding-progress";
import ProjectStatus from "@/components/client/project-status";
import { clients } from "@/lib/data";

export default function ClientDashboardPage() {
    // For demonstration, we'll use the first client's data.
    // In a real app, you'd fetch the logged-in client's data.
    const client = clients[2]; 

    return (
        <div className="grid gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome, {client.name}!</h1>
                <p className="text-muted-foreground">
                    Let&apos;s get your project started. Here&apos;s your progress.
                </p>
            </div>
            <OnboardingProgress onboardingStage={client.onboardingStage} />
            <ProjectStatus status={client.projectStatus} />
        </div>
    );
}
