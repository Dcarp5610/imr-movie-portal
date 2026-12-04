# IMR Movie Portal

A full-stack movie management application built with **Next.js, TypeScript, Tailwind CSS, and Supabase**.

The IMR Movie Portal allows users to browse a movie catalogue, search and filter movies, and view movie information. Administrators can manage movie records, upload movie posters, and review activity history.

## Live Application

- **Deployed Website:** [IMR Movie Portal](https://imr-movie-portal-nine.vercel.app/)

- **GitHub Repository:** [IMR Movie Portal GitHub](https://github.com/Dcarp5610/imr-movie-portal)

- Admin Account: admin@imr.test - password
- User Account: user@imr.test - password

---

## Features

### Movie Catalogue

- Browse movies stored in Supabase.

- Search movies by title.

- Filter movies by release year.

- Sort the movie catalogue.

- View movie titles, actors, release years, and available posters.

### Movie Management

- Add new movies.

- Edit existing movie information.

- Delete movies with confirmation.

- Validate movie information before submission.

- Upload movie poster images to Supabase Storage.

### Authentication and Authorization

- User registration and login.

- User logout.

- Role-based access for administrators and viewers.

- Administrators can manage movie records.

- Viewers can browse the movie catalogue without administrative controls.

### Activity Log

- Record movie creation, updates, and deletions.

- Display activity history to administrators.

- Restrict activity log access to administrators.

---

## Technologies Used

| Technology                  | Purpose                            |
| --------------------------- | ---------------------------------- |
| Next.js                     | Application framework              |
| React                       | User interface                     |
| TypeScript                  | Type safety                        |
| Tailwind CSS                | Styling and responsive layout      |
| Supabase PostgreSQL         | Database                           |
| Supabase Auth               | User authentication                |
| Supabase Storage            | Movie poster storage               |
| Supabase Row Level Security | Database access control            |
| Vercel                      | Application hosting and deployment |
| GitHub                      | Version control and collaboration  |

---

## Database Structure

### Movies Table

The `movies` table stores movie information.

| Column         | Description               |
| -------------- | ------------------------- |
| `id`           | Unique movie identifier   |
| `title`        | Movie title               |
| `actors`       | Array of movie actors     |
| `release_year` | Movie release year        |
| `poster_url`   | Movie poster image URL    |
| `created_at`   | Record creation timestamp |

### Profiles Table

The `profiles` table stores user information and access roles.

| Column  | Description                      |
| ------- | -------------------------------- |
| `id`    | User ID linked to authentication |
| `email` | User email address               |
| `role`  | User role (`admin` or `viewer`)  |

### Activity Log Table

The `activity_log` table records movie-related changes, including the action performed and relevant movie and user information.

### Storage

The `movie-posters` Supabase Storage bucket stores uploaded movie poster images.

---

## Getting Started

### Prerequisites

- Node.js

- npm

- A Supabase project

- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Dcarp5610/imr-movie-portal.git
```

**2. Navigate into the project directory**

```bash
cd imr-movie-portal
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the project root and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Visit [http://localhost:3000](http://localhost:3000) in your browser.

> **Important:** Never commit `.env.local` or expose private credentials in the repository.

---

## Testing

The following tests were performed during development.

| Test                  | Expected Result       | Status |
| --------------------- | --------------------- | ------ |
| Open the movie portal | Movie catalogue loads | Pass   |

| Search movies | Matching movies are displayed | Pass |

| Filter and sort movies | Catalogue updates according to selections | Pass |

| Register and log in | Users can authenticate | Pass |

| Log out | User session ends | Pass |

| Add a movie as an administrator | Movie is saved to Supabase | Pass |

| Edit a movie as an administrator | Movie information is updated | Pass |

| Delete a movie as an administrator | Movie is removed | Pass |

| Upload a movie poster | Poster is uploaded to Supabase Storage | Pass |

| Access activity log as an administrator | Activity history is displayed | Pass |

| Access administrative features as a viewer | Administrative controls are unavailable | Pass |

---

## Group Contributions

The project was developed collaboratively by four group members.

| Team Member       | Responsibilities                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Daniel Carpintero | Project setup, Supabase database configuration, Supabase client, poster upload functionality, GitHub repository, and Vercel deployment |

| Niko Dewit | Navbar, footer, movie cards, movie catalogue page, search, filtering, sorting, and responsive layout |

| Caelan Abugan | Movie form, actor input, add/edit/delete functionality, confirmation dialogs, and movie validation |

| Douglas Dickens | Authentication, user profiles, role-based access, protected routes, and administrator activity log |

All team members contributed code through GitHub commits and collaborated to integrate the application.

---

## Deployment

The application is deployed through Vercel and connected to the GitHub repository.

Updates merged and pushed to the `main` branch trigger a new production deployment.

- **Live Website:** [IMR Movie Portal](https://imr-movie-portal-nine.vercel.app/)

- **GitHub Repository:** [IMR Movie Portal GitHub](https://github.com/Dcarp5610/imr-movie-portal)

---

## Future Improvements

- Add more movie poster images.

- Improve movie details and presentation.

- Expand filtering and catalogue functionality.

- Add additional user profile features.

## AI Usage

- AI was used to help clarify certain coding practices and help fix some bugs such as login and signup not working on Vercel. It was also used in generating header and inline comments to improve code readability. AI was used to generate this README file.
