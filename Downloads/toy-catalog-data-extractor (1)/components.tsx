
import React, { useState, useEffect } from 'react';
import { Product } from './types';

// --- Icons ---
export const SparklesIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm6 0a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0V6h-1a1 1 0 010-2h1V3a1 1 0 011-1zM3 13a1 1 0 011 1v1h1a1 1 0 010 2H4v1a1 1 0 01-2 0v-1H1a1 1 0 010-2h1v-1a1 1 0 011-1zm12-2a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1zM9 8a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0v-1H7a1 1 0 010-2h1V9a1 1 0 011-1z" clipRule="evenodd" />
  </svg>
);

export const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
  </svg>
);


export const ClipboardIcon: React.FC<{ copied: boolean }> = ({ copied }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    {copied ? (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    )}
  </svg>
);


// --- Header Component ---
export const Header: React.FC = () => (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                    <span className="font-bold text-xl text-cyan-400">Toy Catalog Extractor</span>
                </div>
            </div>
        </div>
    </header>
);

// --- ImageGallery Component ---
interface ImageGalleryProps {
  images: string[];
}
export const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => (
  <div className="grid grid-cols-1 gap-4">
    {images.map((imgSrc, index) => (
      <img
        key={index}
        src={imgSrc}
        alt={`Catalog Page ${index + 1}`}
        className="rounded-lg shadow-md w-full object-contain"
      />
    ))}
  </div>
);

// --- JsonViewer Component ---
interface JsonViewerProps {
  data: object;
}
export const JsonViewer: React.FC<JsonViewerProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative h-full">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-1 px-3 rounded-md text-xs flex items-center gap-2 transition-colors z-10"
      >
        <ClipboardIcon copied={copied} />
        {copied ? 'Copied!' : 'Copy JSON'}
      </button>
      <pre className="h-full w-full overflow-auto p-4 bg-gray-900/50 text-sm text-cyan-300 rounded-b-xl">
        <code>{jsonString}</code>
      </pre>
    </div>
  );
};

// --- ResultPanel Component ---
interface ResultPanelProps {
  isLoading: boolean;
  error: string | null;
  products: Product[] | null;
}
export const ResultPanel: React.FC<ResultPanelProps> = ({ isLoading, error, products }) => {
  return (
    <>
    <h2 className="text-xl font-bold text-cyan-400 mb-0 p-4 border-b border-gray-700 flex-shrink-0">
        Extracted Data
    </h2>
    <div className="flex-grow relative">
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800/50 backdrop-blur-sm z-20">
            <svg className="animate-spin h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg">Extracting data...</p>
        </div>
      )}
      {error && (
        <div className="p-4 text-red-400">
            <h3 className="font-bold">Error</h3>
            <p>{error}</p>
        </div>
      )}
      {products && <JsonViewer data={products} />}
      {!isLoading && !error && !products && (
        <div className="p-6 text-center text-gray-500">
            <p>Click "Process Catalog" to see the extracted JSON data here.</p>
        </div>
      )}
    </div>
    </>
  );
};
