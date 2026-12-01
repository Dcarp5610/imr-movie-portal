# IMR Movie Portal

## Project Description

IMR Movie Portal is a web application designed to allow users to
browse, search, and manage a collection of movies. The application
uses Next.js for the frontend and Supabase for database storage
and backend services.

## Technologies Used

- Next.js
- React
- JavaScript
- Tailwind CSS
- Supabase
- Supabase Storage
- Vercel

## Project Setup

### Prerequisites

- Node.js
- npm
- Git
- A Supabase account

### Installation

1. Clone the repository:

   git clone https://github.com/Dcarp5610/imr-movie-portal.git

2. Navigate to the project directory:

   cd imr-movie-portal

3. Install dependencies:

   npm install

4. Create a `.env.local` file in the root directory.

5. Add the following environment variables:

   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

6. Start the development server:

   npm run dev

7. Open http://localhost:3000 in your browser.

## Supabase Configuration

The application uses Supabase for database operations and
image storage.

### Movies Table

The `movies` table stores movie information, including:

- Movie ID
- Title
- Director
- Release year
- Genre
- Rating
- Description
- Poster URL
- Creation timestamp

### Storage

The application uses a Supabase Storage bucket named
`movie-posters` to store movie poster images.

## Deployment

The application is deployed using Vercel.

Live application:

https://imr-movie-portal-nine.vercel.app/

GitHub repository:

https://github.com/Dcarp5610/imr-movie-portal.git

## Team Project

This project was developed as part of the Web Development 2
course at SAIT.