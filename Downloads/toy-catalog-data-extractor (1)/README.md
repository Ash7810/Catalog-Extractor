
# Toy Catalog Data Extractor

This is a web application that uses the Google Gemini API's multimodal capabilities to extract structured product data from images of a toy catalog. Users can upload one or more catalog pages, and the application will return a clean JSON array of all the products found, including their name, SKU, price, category, and a generated description.

## Features

-   **Multi-Image Upload**: Select one or more catalog pages (JPG, PNG, GIF, etc.) from your device.
-   **AI-Powered Data Extraction**: Leverages the powerful `gemini-3-flash-preview` model to understand both the text and images provided.
-   **Structured JSON Output**: Displays the extracted data in a formatted, easy-to-read JSON viewer.
-   **Copy to Clipboard**: A convenient button to copy the entire JSON output.
-   **Clean & Responsive UI**: Built with Tailwind CSS for a modern look and feel on any device.

## Tech Stack

-   **Frontend**: React with TypeScript
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS
-   **AI**: Google Gemini API (`@google/genai`)

## Local Development Setup

### Prerequisites

-   Node.js and npm (or a compatible package manager).
-   A valid Google Gemini API Key.

### Installation

1.  **Clone the repository** (if applicable) and navigate into the project directory.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    This project requires your Gemini API key to be available as an environment variable named `API_KEY`. Ensure this is configured in the environment where you run the application.

4.  **Run the development server**:
    ```bash
    npm run dev
    ```
    The application should now be running, typically at `http://localhost:5173`.

## How to Use

1.  Open the application in your web browser.
2.  Click the **"Upload Images"** button to select the catalog image files you want to process. You can select multiple files at once.
3.  The uploaded images will appear in the left-hand panel.
4.  Click the **"Process Catalog"** button. This will send the images and the extraction prompt to the Gemini API.
5.  The button will show a "Processing..." state. Once the API responds, the extracted product data will be displayed as a formatted JSON array in the right-hand panel.
6.  You can use the **"Copy JSON"** button to easily copy the data to your clipboard.
