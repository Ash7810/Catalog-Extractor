
import React, { useState, useCallback } from 'react';
import { Product } from './types';
import { extractProductData } from './services';
import { ImageGallery, ResultPanel, Header, UploadIcon, SparklesIcon } from './components';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setProducts(null);
      setError(null);
      
      const files = Array.from(event.target.files);
      const filePromises = files.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });

      Promise.all(filePromises)
        .then(base64Images => {
          setUploadedImages(base64Images);
        })
        .catch(err => {
          console.error("Error reading files:", err);
          setError("There was an error reading your image files.");
        });
        
      // Reset file input value to allow re-uploading the same file
      event.target.value = '';
    }
  };

  const handleProcessCatalog = useCallback(async () => {
    if (uploadedImages.length === 0) {
      setError("Please upload at least one catalog image.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setProducts(null);
    try {
      const data = await extractProductData(uploadedImages);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImages]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 h-full">
          
          <div className="lg:col-span-3 h-[calc(100vh-200px)] overflow-y-auto bg-gray-800/50 p-4 rounded-xl shadow-lg border border-gray-700 flex flex-col">
            <div className="flex justify-between items-center mb-4 sticky top-0 bg-gray-800/80 backdrop-blur-sm py-2 z-10 -mt-4 -mx-4 px-4 pt-4">
              <h2 className="text-xl font-bold text-cyan-400">Your Catalog Pages</h2>
              <label htmlFor="image-upload" className="cursor-pointer flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300">
                  <UploadIcon />
                  Upload Images
              </label>
              <input 
                  type="file" 
                  id="image-upload" 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleImageUpload} 
              />
            </div>
            {uploadedImages.length > 0 ? (
              <ImageGallery images={uploadedImages} />
            ) : (
              <div className="flex-grow flex items-center justify-center text-center text-gray-500 border-2 border-dashed border-gray-600 rounded-lg">
                <p>Upload catalog pages to get started.</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 h-[calc(100vh-200px)] flex flex-col gap-6">
            <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700">
              <h2 className="text-xl font-bold text-cyan-400 mb-2">Extract Product Data</h2>
              <p className="text-gray-400 mb-4 text-sm">
                Upload your catalog images and click the button below to extract product information into a structured JSON format using the Gemini API.
              </p>
              <button
                onClick={handleProcessCatalog}
                disabled={isLoading || uploadedImages.length === 0}
                className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-500 disabled:shadow-none disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-cyan-500/30 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    Process Catalog
                  </>
                )}
              </button>
            </div>
            
            <div className="flex-grow bg-gray-800/50 rounded-xl shadow-lg border border-gray-700 overflow-hidden flex flex-col">
              <ResultPanel isLoading={isLoading} error={error} products={products} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
