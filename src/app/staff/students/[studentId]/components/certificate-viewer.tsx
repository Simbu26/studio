'use client';

import type { Certificate } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText } from 'lucide-react';
import Image from 'next/image';

type GroupedCertificates = {
  [key: string]: Certificate[];
};

export default function CertificateViewer({ certificates, studentName }: { certificates: Certificate[], studentName: string }) {
  if (certificates.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Certificates</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 font-semibold">{studentName} has not uploaded any certificates yet.</p>
        </CardContent>
      </Card>
    );
  }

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

  return (
    <Card>
        <CardHeader>
            <CardTitle>Uploaded Certificates</CardTitle>
            <CardDescription>All certificates uploaded by {studentName}.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
        {sortedGroupKeys.map(groupKey => (
            <div key={groupKey}>
            <h2 className="text-xl font-semibold font-headline mb-4">{groupKey}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {grouped[groupKey].map(cert => (
                <Card key={cert.id} className="group flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-lg">{cert.title}</CardTitle>
                        <CardDescription>{cert.category}</CardDescription>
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
                         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button asChild variant="secondary">
                                <a href={cert.fileUrl} download target="_blank" rel="noopener noreferrer">
                                    <Download className="mr-2 h-4 w-4" /> Download
                                </a>
                            </Button>
                        </div>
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
        </CardContent>
    </Card>
  );
}
