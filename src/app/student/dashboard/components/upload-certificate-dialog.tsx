'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { addCertificate } from '@/lib/actions';
import { certificateCategories } from '@/lib/definitions';
import { Loader2, PlusCircle, Sparkles, UploadCloud } from 'lucide-react';
import { suggestCertificateCategory } from '@/ai/flows/suggest-certificate-category';

const formSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  month: z.string().min(1, 'Please select a month.'),
  year: z.coerce.number().min(2000, 'Please enter a valid year.'),
  category: z.enum(certificateCategories, { required_error: 'Please select a category.' }),
  file: z.any().refine(file => file?.length > 0, 'Certificate file is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export function UploadCertificateDialog({ studentId }: { studentId: string }) {
  const [open, setOpen] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      month: '',
      year: new Date().getFullYear(),
      category: undefined,
      file: undefined,
    },
  });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    form.setValue('file', event.target.files);

    if (file.type.startsWith('image/') || file.type === 'application/pdf') {
      setIsSuggesting(true);
      try {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
          const dataUri = reader.result as string;
          const { suggestedCategory } = await suggestCertificateCategory({ certificateDataUri: dataUri });
          if (certificateCategories.includes(suggestedCategory as any)) {
            form.setValue('category', suggestedCategory as FormValues['category']);
             toast({
              title: "AI Suggestion",
              description: `We've suggested a category for your certificate.`,
            });
          }
        };
      } catch (error) {
        console.error('AI suggestion failed:', error);
        toast({
            variant: "destructive",
            title: "AI Suggestion Failed",
            description: `Could not automatically suggest a category. Please select one manually.`,
        });
      } finally {
        setIsSuggesting(false);
      }
    }
  };

  const onSubmit = async (values: FormValues) => {
    const formData = new FormData();
    formData.append('studentId', studentId);
    formData.append('title', values.title);
    formData.append('month', values.month);
    formData.append('year', String(values.year));
    formData.append('category', values.category);
    formData.append('file', values.file[0]);

    try {
      const result = await addCertificate(formData);
      if (result.error) {
        throw new Error(result.error);
      }
      toast({
        title: 'Success!',
        description: 'Your certificate has been uploaded.',
      });
      form.reset();
      setOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    }
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload Certificate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload New Certificate</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new certificate to your profile.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Certificate Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Advanced React Workshop" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Month</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select month" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Year</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 2024" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    Category
                    {isSuggesting && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {certificateCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Certificate File (PDF/JPG/PNG)</FormLabel>
                  <FormControl>
                     <Input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Uploading...' : 'Upload'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
