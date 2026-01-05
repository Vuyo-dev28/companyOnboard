import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Client } from "@/lib/data";
import { Lightbulb, PackageCheck, Hourglass, AlertTriangle } from "lucide-react";
import React from "react";

type ProjectStatusProps = {
    status: Client['projectStatus'];
}

const statusConfig = {
    'In Progress': { icon: Hourglass, color: 'bg-blue-500', description: 'Our team is actively working on your project. We\'ll keep you updated on our progress.' },
    'Launched': { icon: PackageCheck, color: 'bg-purple-500', description: 'Congratulations! Your project has been successfully launched and is now live.' },
    'On Hold': { icon: Lightbulb, color: 'bg-gray-500', description: 'Your project is currently on hold. Please contact us if you are ready to resume.' },
    'Needs Attention': { icon: AlertTriangle, color: 'bg-yellow-500 text-yellow-900', description: 'We need some information or action from you to proceed. Please check your messages.' },
}

export default function ProjectStatus({ status }: ProjectStatusProps) {
    const config = statusConfig[status] || { icon: AlertTriangle, color: 'bg-gray-400', description: 'The project status is unknown.' };
    const Icon = config.icon;

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl font-bold font-headline">Current Project Status</CardTitle>
            </CardHeader>
            <CardContent className="flex items-start gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${config.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                    <Badge className={`${config.color} hover:${config.color} mb-2`}>{status}</Badge>
                    <p className="text-muted-foreground">{config.description}</p>
                </div>
            </CardContent>
        </Card>
    )
}
