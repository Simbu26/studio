export type User = {
  id: string;
  name: string;
  username: string;
  password?: string; // Hashed password, shouldn't be sent to client
  role: 'student' | 'staff';
  department: string;
  // Student specific
  registerNumber?: string;
  year?: 1 | 2 | 3 | 4;
};

export type Certificate = {
  id: string;
  studentId: string;
  title: string;
  month: string;
  year: number;
  category: 'Technical' | 'Sports' | 'Workshop' | 'Internship' | 'Others';
  fileUrl: string;
  fileHint: string;
  issuedDate: string; // ISO 8601 format
};

export const certificateCategories: Certificate['category'][] = [
  'Technical',
  'Sports',
  'Workshop',
  'Internship',
  'Others',
];

export const academicYears: User['year'][] = [1, 2, 3, 4];
