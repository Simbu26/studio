import type { User, Certificate } from './definitions';

// Passwords would be hashed in a real application
export const users: User[] = [
  // Staff
  { id: 'staff-1', name: 'Dr. Evelyn Reed', username: 'ereed', password: 'password', role: 'staff', department: 'Computer Science' },
  { id: 'staff-2', name: 'Prof. Alan Grant', username: 'agrant', password: 'password', role: 'staff', department: 'Computer Science' },

  // Year 1 Students
  { id: 'student-1', name: 'Alice Johnson', username: 'alicej', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2024001', year: 1 },
  { id: 'student-2', name: 'Bob Williams', username: 'bobw', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2024002', year: 1 },
  
  // Year 2 Students
  { id: 'student-3', name: 'Charlie Brown', username: 'charlieb', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2023001', year: 2 },
  { id: 'student-4', name: 'Diana Prince', username: 'dianap', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2023002', year: 2 },
  
  // Year 3 Students
  { id: 'student-5', name: 'Ethan Hunt', username: 'ethanh', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2022001', year: 3 },
  { id: 'student-6', name: 'Fiona Glenanne', username: 'fionag', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2022002', year: 3 },

  // Year 4 Students
  { id: 'student-7', name: 'George Costanza', username: 'georgec', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2021001', year: 4 },
  { id: 'student-8', name: 'Hannah Abbott', username: 'hannaha', password: 'password', role: 'student', department: 'Computer Science', registerNumber: 'CS2021002', year: 4 },
];

export const certificates: Certificate[] = [
  { 
    id: 'cert-1', 
    studentId: 'student-5', 
    title: 'Advanced React Workshop', 
    month: 'March', 
    year: 2024, 
    category: 'Workshop', 
    fileUrl: 'https://picsum.photos/seed/cert1/600/400', 
    fileHint: 'certificate document',
    issuedDate: '2024-03-15T00:00:00.000Z'
  },
  { 
    id: 'cert-2', 
    studentId: 'student-5', 
    title: 'Web Dev Internship', 
    month: 'April', 
    year: 2024, 
    category: 'Internship', 
    fileUrl: 'https://picsum.photos/seed/cert2/600/400', 
    fileHint: 'letter company',
    issuedDate: '2024-04-30T00:00:00.000Z'
  },
  { 
    id: 'cert-3', 
    studentId: 'student-7', 
    title: 'National Level Hackathon - 1st Prize', 
    month: 'February', 
    year: 2024, 
    category: 'Technical', 
    fileUrl: 'https://picsum.photos/seed/cert3/600/400', 
    fileHint: 'award trophy',
    issuedDate: '2024-02-20T00:00:00.000Z'
  },
  { 
    id: 'cert-4', 
    studentId: 'student-4', 
    title: 'Inter-college Basketball Tournament', 
    month: 'January', 
    year: 2024, 
    category: 'Sports', 
    fileUrl: 'https://picsum.photos/seed/cert4/600/400', 
    fileHint: 'sports medal',
    issuedDate: '2024-01-25T00:00:00.000Z'
  },
   { 
    id: 'cert-5', 
    studentId: 'student-5', 
    title: 'Python for Data Science', 
    month: 'January', 
    year: 2024, 
    category: 'Technical', 
    fileUrl: 'https://picsum.photos/seed/cert5/600/400',
    fileHint: 'code data',
    issuedDate: '2024-01-18T00:00:00.000Z'
  },
];
