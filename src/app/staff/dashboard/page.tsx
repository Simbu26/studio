import DashboardLayout from "@/components/dashboard-layout";
import { verifySession } from "@/lib/auth";
import { users as allUsers } from "@/lib/data";
import { StudentManagement } from "./components/student-management";

export default async function StaffDashboardPage() {
  await verifySession('staff', '/login/staff');
  
  const students = allUsers.filter(u => u.role === 'student');

  return (
    <DashboardLayout active="students">
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Student Management</h1>
                <p className="text-muted-foreground">View, add, edit, or remove student profiles.</p>
            </div>
        </div>
        <StudentManagement students={students} />
    </DashboardLayout>
  );
}
