'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Client } from "@/lib/data"
import { CheckCircle2, Circle, FileText, Landmark, Milestone } from "lucide-react"
import Link from "next/link"

type OnboardingProgressProps = {
  onboardingStage: Client['onboardingStage']
}

const getStepStatus = (step: keyof Client['onboardingStage'], stage: Client['onboardingStage']) => {
    if (step === 'paymentStatus') {
        return stage.paymentStatus === 'Paid'
    }
    return stage[step] as boolean;
}

export default function OnboardingProgress({ onboardingStage }: OnboardingProgressProps) {

  const steps = [
    { id: 'formCompleted', title: 'Intake Form', description: 'Fill out project details', icon: FileText, href: '/intake', completed: getStepStatus('formCompleted', onboardingStage) },
    { id: 'contractSigned', title: 'Sign Contract', description: 'Review and sign the agreement', icon: Milestone, href: '#', completed: getStepStatus('contractSigned', onboardingStage) },
    { id: 'paymentStatus', title: 'Initial Payment', description: 'Complete the project deposit', icon: Landmark, href: '#', completed: getStepStatus('paymentStatus', onboardingStage) },
  ];

  const allStepsCompleted = steps.every(step => step.completed);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-headline">Onboarding Checklist</CardTitle>
        <CardDescription>Complete these steps to kick off your project.</CardDescription>
      </CardHeader>
      <CardContent>
        {allStepsCompleted ? (
            <div className="flex flex-col items-center justify-center gap-4 text-center p-8 bg-green-50/50 rounded-lg">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
                <h3 className="text-xl font-semibold">Onboarding Complete!</h3>
                <p className="text-muted-foreground">Thank you! We have everything we need to get started.</p>
            </div>
        ) : (
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${step.completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {step.completed ? <CheckCircle2 className="h-6 w-6" /> : <step.icon className="h-6 w-6" />}
                </div>
                {index < steps.length - 1 && <div className={`mt-2 h-16 w-px ${step.completed ? 'bg-primary' : 'bg-border'}`} />}
              </div>
              <div className="flex-1 pt-1.5">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {!step.completed && (
                  <Button asChild className="mt-3">
                    <Link href={step.href}>
                      {`Complete Step ${index + 1}`}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        )}
      </CardContent>
    </Card>
  )
}
