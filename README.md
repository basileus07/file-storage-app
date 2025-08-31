# Typeface Dropbox

A simplified Dropbox-like file storage and sharing application built with Next.js, TypeScript, and Tailwind CSS.

## Features

### ✅ Core Functionality
- **File Upload**: Drag & drop or click to upload files
- **File Listing**: View all uploaded files with metadata
- **File Download**: Download files directly from the application
- **File Preview**: View text files and image previews

### ✅ Technical Features
- **RESTful APIs**: Complete backend API implementation
- **Persistent Storage**: SQLite database for metadata
- **File Validation**: Type and size restrictions (1MB max)
- **Error Handling**: Comprehensive error management
- **Responsive Design**: Mobile-friendly interface

### ✅ Supported File Types
- Text files (`.txt`)
- Images (`.jpg`, `.jpeg`, `.png`, `.gif`)
- JSON files (`.json`)
- CSV files (`.csv`)
- PDF files (`.pdf`)

## Technology Stack

### Backend
- **Next.js 15**: Full-stack framework with API routes
- **TypeScript**: Type-safe development
- **SQLite**: Lightweight database for file metadata
- **Node.js**: Server-side runtime

### Frontend
- **React 18**: Modern UI library
- **Tailwind CSS**: Utility-first CSS framework
- **React Context**: State management
- **Next.js App Router**: Modern routing system

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── files/         # File management APIs
│   ├── files/             # File viewer pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── FileList.tsx       # File listing component
│   ├── FileUpload.tsx     # File upload component
│   └── FileViewer.tsx     # File viewer component
├── contexts/              # React contexts
│   └── FileContext.tsx    # Global file state management
└── lib/                   # Utility libraries
    ├── database.ts        # Database management
    └── file-utils.ts      # File utility functions
```

## API Endpoints

### File Management
- `GET /api/files` - Get all files
- `POST /api/files` - Upload a new file
- `GET /api/files/[id]` - Get file metadata
- `DELETE /api/files/[id]` - Delete a file
- `GET /api/files/[id]/download` - Download a file

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd typeface-dropbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Database Setup
The application automatically creates:
- SQLite database file (`files.db`)
- Uploads directory (`uploads/`)

## Usage

### Uploading Files
1. Drag and drop files onto the upload area
2. Or click the upload area to select files
3. Supported formats: txt, jpg, png, gif, json, csv, pdf
4. Maximum file size: 1MB

### Managing Files
- View all uploaded files on the home page
- Click on a file to view its contents
- Download files using the download button
- Files are automatically organized by upload date

### File Preview
- **Text files**: Display content in a readable format
- **Images**: Show image preview
- **Other files**: Download option only

## Development

### Code Quality
- **Single Responsibility Principle**: Each component has a single, well-defined purpose
- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting and formatting
- **Tailwind CSS**: Consistent design system

### State Management
- **React Context**: Global state for file management
- **Reducer Pattern**: Predictable state updates
- **Error Handling**: Comprehensive error states

### File Storage
- **Local Storage**: Files stored in `uploads/` directory
- **Database**: SQLite for metadata storage
- **Validation**: File type and size validation

## Deployment

### Environment Setup
The application is ready for deployment with minimal configuration:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

### Production Considerations
- Ensure the `uploads/` directory is writable
- Consider using cloud storage (AWS S3, Azure Blob) for production
- Implement user authentication for multi-user support
- Add rate limiting for API endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is built as part of a technical assessment and is for educational purposes.

## Acknowledgments

- Built with Next.js and Tailwind CSS
- Inspired by Dropbox's file management interface
- Uses modern React patterns and best practices
