import FileViewer from '@/components/FileViewer';

interface FilePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function FilePage({ params }: FilePageProps) {
  const { id } = await params;
  return <FileViewer fileId={id} />;
}
