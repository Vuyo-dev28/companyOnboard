import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Client } from "@/lib/data"
import { CheckCircle2, Clock, XCircle, MoreHorizontal, AlertCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

type ClientProgressProps = {
  clients: Client[]
}

const PaymentStatusBadge = ({ status }: { status: Client['onboardingStage']['paymentStatus'] }) => {
  switch (status) {
    case 'Paid':
      return <Badge variant="default" className="bg-green-500 hover:bg-green-600">Paid</Badge>
    case 'Pending':
      return <Badge variant="secondary" className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500">Pending</Badge>
    case 'Unpaid':
      return <Badge variant="destructive">Unpaid</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

const ProjectStatusBadge = ({ status }: { status: Client['projectStatus'] }) => {
    switch (status) {
      case 'Launched':
        return <Badge className="bg-purple-500 hover:bg-purple-600">Launched</Badge>
      case 'In Progress':
        return <Badge className="bg-blue-500 hover:bg-blue-600">In Progress</Badge>
      case 'On Hold':
        return <Badge variant="secondary" className="bg-gray-500 hover:bg-gray-600">On Hold</Badge>
      case 'Needs Attention':
        return <Badge variant="destructive">Needs Attention</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

const OnboardingStep = ({ completed }: { completed: boolean }) => {
    return completed ? (
        <CheckCircle2 className="h-5 w-5 text-green-500" />
    ) : (
        <Clock className="h-5 w-5 text-yellow-500" />
    )
}

export default function ClientProgress({ clients }: ClientProgressProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Onboarding Clients</CardTitle>
        <CardDescription>
          A list of clients currently in the onboarding pipeline.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead className="text-center">Intake Form</TableHead>
              <TableHead className="text-center">Contract</TableHead>
              <TableHead className="text-center">Payment</TableHead>
              <TableHead>Project Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar data-ai-hint="person face">
                      <AvatarImage src={client.avatarUrl} alt={client.name} />
                      <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{client.name}</div>
                      <div className="text-sm text-muted-foreground">{client.company}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                    <div className="flex justify-center"><OnboardingStep completed={client.onboardingStage.formCompleted} /></div>
                </TableCell>
                <TableCell className="text-center">
                    <div className="flex justify-center"><OnboardingStep completed={client.onboardingStage.contractSigned} /></div>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center"><PaymentStatusBadge status={client.onboardingStage.paymentStatus} /></div>
                </TableCell>
                <TableCell>
                    <ProjectStatusBadge status={client.projectStatus} />
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View client details</DropdownMenuItem>
                      <DropdownMenuItem>Send reminder email</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600">Archive client</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
