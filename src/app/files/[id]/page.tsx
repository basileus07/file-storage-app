import FileViewer from '@/components/FileViewer';

interface FilePageProps {
  params: {
    id: string;
  };
}

export default function FilePage({ params }: FilePageProps) {
  return <FileViewer fileId={params.id} />;
}
