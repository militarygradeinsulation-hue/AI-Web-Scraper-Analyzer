
export interface ScrapedData {
  markdown: string;
  metadata: {
    title?: string;
    description?: string;
    sourceURL?: string;
    [key: string]: any;
  };
}

export interface HistoryItem {
  id: string;
  url: string;
  status: 'Success' | 'Failed';
  timestamp: string;
}
