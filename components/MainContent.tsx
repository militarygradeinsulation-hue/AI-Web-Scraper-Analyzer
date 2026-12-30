
import React from 'react';
import { ScrapedData } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface MainContentProps {
  url: string;
  setUrl: (url: string) => void;
  handleScrape: () => void;
  isLoadingScrape: boolean;
  scrapedData: ScrapedData | null;
  geminiPrompt: string;
  setGeminiPrompt: (prompt: string) => void;
  handleGenerate: () => void;
  isLoadingGemini: boolean;
  geminiResponse: string;
}

const MainContent: React.FC<MainContentProps> = ({
  url,
  setUrl,
  handleScrape,
  isLoadingScrape,
  scrapedData,
  geminiPrompt,
  setGeminiPrompt,
  handleGenerate,
  isLoadingGemini,
  geminiResponse,
}) => {
  return (
    <div className="flex-1 flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        <header className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-white mb-2">Scrape & Analyze</h1>
          <p className="text-gray-400">Enter a URL to scrape its content, then ask Gemini questions about it.</p>
        </header>

        <div className="flex items-center gap-2">
          <div className="relative flex-grow">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">https://</span>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="example.com/page"
              className="w-full bg-gray-900 border border-gray-700 rounded-md py-2 pl-16 pr-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-white"
            />
          </div>
          <button
            onClick={handleScrape}
            disabled={isLoadingScrape || !url}
            className="bg-primary text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isLoadingScrape ? (
              <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
            ) : (
              'Scrape'
            )}
          </button>
        </div>

        {scrapedData && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 space-y-4">
              <div className="pb-4 border-b border-gray-800">
                  <h2 className="text-xl font-semibold text-white">{scrapedData.metadata.title || 'Scraped Content'}</h2>
                  <a href={scrapedData.metadata.sourceURL} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">{scrapedData.metadata.sourceURL}</a>
                  <p className="text-gray-400 mt-2 text-sm">{scrapedData.metadata.description}</p>
              </div>
              <div>
                  <h3 className="text-lg font-medium text-gray-300 mb-2">Markdown Content</h3>
                  <pre className="bg-gray-950 text-gray-300 p-3 rounded-md text-xs overflow-x-auto max-h-96">{scrapedData.markdown}</pre>
              </div>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 p-4 bg-gray-900/50 backdrop-blur-sm border-t border-gray-800">
        <div className="max-w-4xl mx-auto space-y-4">
            {geminiResponse && (
                <div className="bg-gray-800 p-4 rounded-lg">
                    <h3 className="text-md font-semibold text-white mb-2 flex items-center gap-2">
                        <SparklesIcon className="w-5 h-5 text-purple-400"/>
                        Gemini's Analysis
                    </h3>
                    <p className="text-gray-300 whitespace-pre-wrap">{geminiResponse}</p>
                </div>
            )}
            <div className="flex items-start gap-2">
                <textarea
                    value={geminiPrompt}
                    onChange={(e) => setGeminiPrompt(e.target.value)}
                    placeholder={scrapedData ? "Ask a question about the content..." : "Scrape a page first..."}
                    rows={2}
                    disabled={!scrapedData || isLoadingGemini}
                    className="flex-grow bg-gray-800 border border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-white disabled:bg-gray-800/50"
                />
                <button
                    onClick={handleGenerate}
                    disabled={!scrapedData || !geminiPrompt || isLoadingGemini}
                    className="bg-primary text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center h-[42px]"
                    style={{ minWidth: '100px' }}
                >
                {isLoadingGemini ? (
                    <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                ) : (
                    <div className="flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4" />
                        Generate
                    </div>
                )}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
