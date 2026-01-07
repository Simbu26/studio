'use client';

import { useState } from 'react';
import type { Certificate } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { MoreVertical, Trash2, Edit, FileText } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import { deleteCertificate } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

type GroupedCertificates = {
  [key: string]: Certificate[];
};

export default function CertificateList({ initialCertificates }: { initialCertificates: Certificate[] }) {
  const [certificates, setCertificates] = useState<Certificate[]>(initialCertificates);
  const { toast } = useToast();

  const handleDelete = async (certificateId: string) => {
    try {
      const result = await deleteCertificate(certificateId);
      if (result.error) throw new Error(result.error);
      
      setCertificates(certs => certs.filter(c => c.id !== certificateId));
      toast({
        title: "Certificate Deleted",
        description: "The certificate has been successfully removed.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete certificate.",
      });
    }
  };

  const grouped = certificates.reduce((acc: GroupedCertificates, cert) => {
    const key = `${cert.month} ${cert.year}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(cert);
    return acc;
  }, {});
  
  const sortedGroupKeys = Object.keys(grouped).sort((a, b) => {
    const dateA = new Date(a);
    const dateB = new Date(b);
    return dateB.getTime() - dateA.getTime();
  });

  if (certificates.length === 0) {
    return (
        <Card className="text-center py-12">
            <CardHeader>
                <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                <CardTitle className="mt-4">No Certificates Found</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>You haven't uploaded any certificates yet. Click the "Upload Certificate" button to get started.</CardDescription>
            </CardContent>
        </Card>
    )
  }

  return (
    <div className="space-y-8">
      {sortedGroupKeys.map(groupKey => (
        <div key={groupKey}>
          <h2 className="text-xl font-semibold font-headline mb-4">{groupKey}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped[groupKey].map(cert => (
              <Card key={cert.id} className="group flex flex-col">
                <CardHeader className="flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription>{cert.category}</CardDescription>
                  </div>
                   <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem disabled>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>Edit</span>
                          </DropdownMenuItem>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive focus:text-destructive">
                               <Trash2 className="mr-2 h-4 w-4" />
                               <span>Delete</span>
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this certificate from our servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(cert.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                   </AlertDialog>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <div className="relative aspect-video w-full rounded-md overflow-hidden mt-2 mb-4 flex-grow">
                    <Image
                      src={cert.fileUrl}
                      alt={cert.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={cert.fileHint}
                    />
                  </div>
                   <p className="text-xs text-muted-foreground">
                    Issued: {new Date(cert.issuedDate).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
