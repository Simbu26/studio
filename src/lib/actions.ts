'use server';

import { z } from 'zod';
import { users, certificates } from './data';
import { createSession } from './auth';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const AuthSchema = z.object({
  username: z.string(),
  password: z.string(),
  role: z.enum(['student', 'staff']),
});

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    const parsedData = AuthSchema.parse(Object.fromEntries(formData.entries()));
    const { username, password, role } = parsedData;

    const user = users.find(u => u.username === username && u.role === role);

    if (!user || user.password !== password) {
      return 'Invalid username or password.';
    }

    await createSession(user.id);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return 'Validation failed. Please check your inputs.';
    }
    return 'An unknown error occurred.';
  }

  const role = formData.get('role');
  redirect(role === 'student' ? '/student/dashboard' : '/staff/dashboard');
}


const AddCertificateSchema = z.object({
  studentId: z.string(),
  title: z.string().min(3),
  month: z.string(),
  year: z.coerce.number(),
  category: z.enum(['Technical', 'Sports', 'Workshop', 'Internship', 'Others']),
  file: z.any(),
});


export async function addCertificate(formData: FormData) {
  try {
    const rawFormData = Object.fromEntries(formData.entries());
    const validatedFields = AddCertificateSchema.safeParse(rawFormData);
    
    if (!validatedFields.success) {
      return {
        error: "Invalid form data.",
      };
    }
    
    const { studentId, title, month, year, category } = validatedFields.data;
    
    // In a real app, you would upload the file to a storage service (e.g., S3, Firebase Storage)
    // and get a URL. Here, we'll just use a placeholder.
    const newCertificate = {
      id: `cert-${Date.now()}`,
      studentId,
      title,
      month,
      year,
      category,
      fileUrl: `https://picsum.photos/seed/new-cert-${Date.now()}/600/400`,
      fileHint: "document paper",
      issuedDate: new Date().toISOString(),
    };

    certificates.push(newCertificate);
    revalidatePath('/student/dashboard');
    return { success: true };
  } catch (error) {
    return {
      error: 'Failed to add certificate.',
    };
  }
}

export async function deleteCertificate(certificateId: string) {
    try {
        const index = certificates.findIndex(c => c.id === certificateId);
        if (index === -1) {
            return { error: 'Certificate not found.' };
        }
        certificates.splice(index, 1);
        
        revalidatePath('/student/dashboard');
        return { success: true };
    } catch(e) {
        return { error: "An error occured while deleting the certificate."}
    }
}
