import { useState } from 'react';
import { Layout } from './components/Layout';
import { Landing } from './components/pages/Landing';
import { UploadAnalysis } from './components/pages/UploadAnalysis';
import { GeneratorConfig } from './components/pages/GeneratorConfig';
import { Evaluation } from './components/pages/Evaluation';
import { Download } from './components/pages/Download';

export type Page = 'overview' | 'datasets' | 'generators' | 'evaluation' | 'download';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('overview');
  const [datasetId, setDatasetId] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Landing onStartProject={() => setCurrentPage('datasets')} />;
      case 'datasets':
        return (
          <UploadAnalysis
            onNext={() => setCurrentPage('generators')}
            setDatasetId={(id: string) => setDatasetId(id)}
          />
        );
      case 'generators':
        return (
          <GeneratorConfig
            onNext={() => setCurrentPage('evaluation')}
            datasetId={datasetId}
            setJobId={(id: string) => setJobId(id)}
          />
        );
      case 'evaluation':
        return (
          <Evaluation
            onNext={() => setCurrentPage('download')}
            jobId={jobId}
          />
        );
      case 'download':
        return <Download />;
      default:
        return <Landing onStartProject={() => setCurrentPage('datasets')} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
