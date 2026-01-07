import DashboardLayout from '@/components/dashboard-layout';
import { verifySession } from '@/lib/auth';
import { users, certificates as allCertificates } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CertificateViewer from './components/certificate-viewer';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default async function StudentProfilePage({ params }: { params: { studentId: string } }) {
  await verifySession('staff', '/login/staff');

  const student = users.find(u => u.id === params.studentId && u.role === 'student');
  if (!student) {
    notFound();
  }

  const certificates = allCertificates.filter(c => c.studentId === student.id);

  return (
    <DashboardLayout active="students">
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <Button variant="link" asChild className="p-0 h-auto text-muted-foreground">
              <Link href="/staff/dashboard">← Back to all students</Link>
            </Button>
            <h1 className="text-3xl font-bold font-headline">{student.name}'s Profile</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" disabled><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
            <Button variant="destructive" disabled><Trash2 className="mr-2 h-4 w-4" /> Delete Profile</Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Student Details</CardTitle>
            <CardDescription>Personal and academic information.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="font-semibold text-muted-foreground">Name</p>
                <p>{student.name}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Register No.</p>
                <p>{student.registerNumber}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Department</p>
                <p>{student.department}</p>
              </div>
              <div>
                <p className="font-semibold text-muted-foreground">Year</p>
                <p>Year {student.year}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <CertificateViewer certificates={certificates} studentName={student.name} />
      </div>
    </DashboardLayout>
  );
}
