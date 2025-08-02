# RAG Frontend Application

This is a React + TypeScript frontend for a Retrieval-Augmented Generation (RAG) assistant. The application allows users to upload documents, view their uploaded documents, and interact with an AI assistant that can answer questions based on the uploaded content.

## Features

- **Chat Interface:** Ask questions about your uploaded documents and receive AI-generated answers with cited sources.
- **Document Upload:** Upload PDF, DOC, or DOCX files for the assistant to use as knowledge sources.
- **Document List:** View and manage your uploaded documents.
- **Responsive Design:** Works well on both desktop and mobile devices.
- **Modern UI:** Built with Tailwind CSS and Lucide icons.

## Tech Stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/icons/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/imenesesr/rag-frontend.git
   cd rag-frontend
   ```

2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory and add your API base URL:
   ```
   VITE_API_BASE_URL=http://your-api-url
   ```

4. **Start the development server:**
   ```sh
   npm run dev
   # or
   yarn dev
   ```

5. **Open the app:**
   Visit [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/` - Main source code
  - `components/` - React components (Chat, Sidebar, Document management)
  - `services/` - API service for backend communication
  - `types/` - TypeScript type definitions
- `public/` - Static assets
- `index.html` - Main HTML entry point
- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT

---

**Note:** This frontend requires a compatible backend API for chat and