import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Activity, Syringe } from 'lucide-react';

const patients = [
  { id: 'P001', name: 'Aarav Patel', age: 68, lastCheckup: '2024-07-15', status: 'Stable' },
  { id: 'P002', name: 'Sunita Devi', age: 45, lastCheckup: '2024-07-20', status: 'Monitoring' },
  { id: 'P003', name: 'Ravi Kumar', age: 32, lastCheckup: '2024-06-30', status: 'Needs Follow-up' },
  { id: 'P004', name: 'Priya Sharma', age: 28, lastCheckup: '2024-07-22', status: 'Stable' },
  { id: 'P005', name: 'Amit Singh', age: 55, lastCheckup: '2024-07-18', status: 'Monitoring' },
];

const statusVariant: { [key: string]: BadgeProps['variant'] } = {
  'Stable': 'default',
  'Monitoring': 'secondary',
  'Needs Follow-up': 'destructive',
}

export default function CommunityWorkerPage() {
  return (
    <div className="space-y-8">
       <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
          <Users className="w-6 h-6 text-primary" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Community Health Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor community health and manage patient schedules.
            </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patients Monitored</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">+5 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vaccinations Due</CardTitle>
            <Syringe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">In the next 7 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">3</div>
            <p className="text-xs text-muted-foreground">High-risk cases identified</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Patient List</CardTitle>
          <CardDescription>List of all patients currently under observation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Age</TableHead>
                <TableHead className="hidden md:table-cell">Last Checkup</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.id}</TableCell>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell className="hidden sm:table-cell">{patient.age}</TableCell>
                  <TableCell className="hidden md:table-cell">{patient.lastCheckup}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[patient.status] || 'outline'}>{patient.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
