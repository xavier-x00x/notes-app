# Notes App

A modern notes-taking application built with Nuxt 4 and Firebase.

## Features

- 🔐 **Authentication**: Sign in with Google
- 📝 **CRUD Operations**: Create, read, update, and delete notes
- 🔄 **Real-time Sync**: Automatic synchronization with Firestore
- 🏷️ **Tags & Categories**: Organize notes with tags
- 🔍 **Search & Filter**: Find notes quickly
- 📌 **Pin Notes**: Keep important notes at the top
- 📱 **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Framework**: Nuxt 4
- **Styling**: Tailwind CSS + Shadcn Vue
- **State Management**: Pinia
- **Database & Auth**: Firebase (Firestore + Auth)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** with Google Sign-in
4. Enable **Firestore Database**
5. Get your Firebase configuration from Project Settings

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

Edit `.env` with your Firebase configuration values.

### 4. Firestore Setup

Create a Firestore database and create an index for the notes collection:

1. Go to Firestore Console
2. Create a database (start in production mode or test mode)
3. Create index on `notes` collection with:
   - `userId` (Ascending)
   - `updatedAt` (Descending)

Note: When you first query the notes, Firestore will show a link in the console to create the required index automatically.

### 5. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
notes-app/
├── components/
│   ├── ui/           # Reusable UI components (Button, Card, Input)
│   ├── NoteCard.vue  # Note display component
│   └── NoteEditor.vue # Note create/edit modal
├── composables/
│   ├── useAuth.ts           # Authentication logic
│   ├── useNotes.ts          # Notes CRUD operations
│   └── useSearchAndFilter.ts # Search and filter logic
├── layouts/
│   └── dashboard.vue  # Dashboard layout
├── lib/
│   ├── firebase.ts    # Firebase initialization
│   └── utils.ts       # Utility functions
├── middleware/
│   └── auth.global.ts # Global auth middleware
├── pages/
│   ├── index.vue      # Landing/redirect page
│   ├── login.vue      # Login page
│   └── dashboard.vue  # Main notes dashboard
├── plugins/
│   └── firebase.ts    # Firebase plugin
├── stores/            # Pinia stores (if needed)
├── types/
│   └── index.ts       # TypeScript types
└── app.vue            # Root component
```

## Usage

1. **Sign In**: Click "Sign in with Google" on the login page
2. **Create Note**: Click "New Note" button on the dashboard
3. **Edit Note**: Click the pencil icon on any note card
4. **Delete Note**: Click the trash icon on any note card
5. **Pin Note**: Click the pin icon to pin/unpin notes
6. **Search**: Use the search bar to find notes by title or content
7. **Filter by Tag**: Click on tags to filter notes

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Make sure to add your environment variables in Vercel settings.

### Deploy to Netlify

```bash
npm run build
```

Connect your repository to Netlify and add environment variables.

## License

MIT
