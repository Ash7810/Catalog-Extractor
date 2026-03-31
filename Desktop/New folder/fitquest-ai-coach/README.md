# FitQuest AI Coach

FitQuest AI Coach is a backend application designed to provide fitness coaching through an interactive chatbot interface. This project integrates Gemini AI to enhance user experience by providing intelligent responses to fitness-related queries.

## Project Structure

```
fitquest-ai-coach
├── src
│   ├── server
│   │   ├── index.ts         # Entry point of the backend application
│   │   ├── config.ts        # Configuration settings for the server
│   │   └── routes
│   │       └── api.ts       # API routes for handling requests
│   ├── services
│   │   ├── gemini.ts        # Logic for interacting with Gemini AI
│   │   └── chat.ts          # Chat management logic
│   ├── types
│   │   └── index.ts         # TypeScript interfaces and types
│   └── public
│       └── fitquest.html    # Frontend HTML for the chatbot interface
├── package.json              # npm configuration file
├── tsconfig.json             # TypeScript configuration file
└── README.md                 # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd fitquest-ai-coach
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables in a `.env` file (if applicable).

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000` to access the FitQuest AI Coach.

## Gemini AI Integration

The application utilizes Gemini AI to provide intelligent responses to user queries. The integration is handled in the `src/services/gemini.ts` file, which communicates with the Gemini API to process user inputs and return relevant fitness advice.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.