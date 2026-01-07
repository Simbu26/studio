import DashboardLayout from "@/components/dashboard-layout";
import { verifySession } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { certificates as allCertificates } from "@/lib/data";
import CertificateList from "./components/certificate-list";
import { UploadCertificateDialog } from "./components/upload-certificate-dialog";

export default async function StudentDashboardPage() {
  const user = await verifySession('student', '/login/student');
  const certificates = allCertificates.filter(c => c.studentId === user.id);

  return (
    <DashboardLayout active="dashboard">
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold font-headline">Welcome, {user.name.split(' ')[0]}!</h1>
                <p className="text-muted-foreground">Here's an overview of your achievements.</p>
            </div>
            <UploadCertificateDialog studentId={user.id}/>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>Your personal and academic details.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <p className="font-semibold text-muted-foreground">Name</p>
                        <p>{user.name}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-muted-foreground">Register No.</p>
                        <p>{user.registerNumber}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-muted-foreground">Department</p>
                        <p>{user.department}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-muted-foreground">Year</p>
                        <p>Year {user.year}</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <CertificateList initialCertificates={certificates} />
      </div>
    </DashboardLayout>
  );
}
