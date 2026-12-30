
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { HistoryItem, ScrapedData } from './types';
import { MOCK_URL, MOCK_SCRAPED_DATA, MOCK_HISTORY } from './constants';
import { analyzeContent } from './services/geminiService';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('gen.hexa3d.io/free-online-ai-3d-image-to-model-generator');
  const [scrapedData, setScrapedData] = useState<ScrapedData | null>(null);
  const [isLoadingScrape, setIsLoadingScrape] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>(MOCK_HISTORY);
  
  const [geminiPrompt, setGeminiPrompt] = useState<string>('');
  const [isLoadingGemini, setIsLoadingGemini] = useState<boolean>(false);
  const [geminiResponse, setGeminiResponse] = useState<string>('');

  const handleScrape = () => {
    setIsLoadingScrape(true);
    setScrapedData(null);
    setGeminiResponse('');
    setGeminiPrompt('');
    
    setTimeout(() => {
      let data: ScrapedData;
      let status: 'Success' | 'Failed' = 'Success';

      if (`https://${url}` === MOCK_URL || url === MOCK_URL.replace('https://', '')) {
        data = MOCK_SCRAPED_DATA;
      } else {
        data = {
          markdown: `# Scrape Failed\n\nCould not fetch content for the URL: \`${url}\`. This is a mock interface. Please use the pre-filled URL to see a successful scrape.`,
          metadata: {
            title: 'Scrape Failed',
            sourceURL: `https://${url}`,
          },
        };
        status = 'Failed';
      }
      
      const newHistoryItem: HistoryItem = {
        id: (history.length + 1).toString(),
        url: url,
        status: status,
        timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }),
      };

      setHistory([newHistoryItem, ...history]);
      setScrapedData(data);
      setIsLoadingScrape(false);
    }, 1500);
  };

  const handleGenerate = async () => {
    if (!scrapedData || !geminiPrompt) return;
    
    setIsLoadingGemini(true);
    setGeminiResponse('');

    const response = await analyzeContent(scrapedData.markdown, geminiPrompt);
    
    setGeminiResponse(response);
    setIsLoadingGemini(false);
  };

  return (
    <div className="flex bg-gray-950 text-white min-h-screen font-sans">
      <Sidebar history={history} />
      <main className="flex-1">
        <MainContent
          url={url}
          setUrl={setUrl}
          handleScrape={handleScrape}
          isLoadingScrape={isLoadingScrape}
          scrapedData={scrapedData}
          geminiPrompt={geminiPrompt}
          setGeminiPrompt={setGeminiPrompt}
          handleGenerate={handleGenerate}
          isLoadingGemini={isLoadingGemini}
          geminiResponse={geminiResponse}
        />
      </main>
    </div>
  );
};

export default App;
