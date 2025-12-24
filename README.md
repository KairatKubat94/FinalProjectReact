# Student Catalog SPA

A single-page application built with React JS and Bootstrap that displays a catalog of students with detailed information pages.

## Features

- **Student Catalog**: View a grid of student cards with basic information
- **Pagination**: Initially displays 10 students with a "See more" button to load 10 more
- **Detail View**: Click any student card to see full details
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Bootstrap Styling**: Clean, professional UI using Bootstrap 5

## Tech Stack

- **React 18.3.1** - Frontend framework
- **React Router DOM 7.11.0** - Client-side routing
- **Bootstrap 5.3.8** - CSS framework
- **TypeScript** - Type safety
- **Vite** - Build tool

## Project Structure

```
src/
├── data/
│   └── students.js          # Student data array
├── app/
│   ├── components/
│   │   ├── StudentCard.tsx  # Individual student card component
│   │   ├── StudentList.tsx  # Catalog view with pagination
│   │   └── StudentDetail.tsx # Student detail page
│   └── App.tsx             # Main app with routing
└── styles/
    └── index.css           # Bootstrap imports
```

## Installation

```bash
npm install
```

## Running the Project

```bash
npm start
```

The application will be available at `http://localhost:5173`

## Implementation Details

### Pagination ("See More") Implementation

The pagination is implemented in the `StudentList` component using React state:

1. **Initial State**: `displayCount` is set to 10 to show the first 10 students
2. **See More Button**: When clicked, updates `displayCount` to 20
3. **Button State**: 
   - Shows "See More" button when displayCount < 20 and there are more students
   - Shows disabled "All Students Loaded" button when displayCount >= 20
4. **Display Logic**: Uses `students.slice(0, displayCount)` to show only the required number of students

### Navigation Implementation

Navigation is implemented using React Router DOM:

1. **Router Setup**: `BrowserRouter` wraps the entire application in `App.tsx`
2. **Routes**:
   - `/` - Student catalog/list view (StudentList component)
   - `/students/:id` - Individual student detail page (StudentDetail component)
3. **Navigation Methods**:
   - **To Detail**: Click on any student card triggers `navigate(\`/students/\${id}\`)`
   - **Back to List**: "Back to List" button in detail view calls `navigate('/')`
4. **URL Parameters**: The detail page uses `useParams()` hook to extract the student ID from the URL
5. **Student Lookup**: Finds the student data using `students.find(s => s.id === Number(id))`

## Data Structure

Each student object contains:
- `id`: Unique identifier
- `fullName`: Student's full name
- `group`: Academic group/class
- `year`: Year of study (1-4)
- `gpa`: Grade point average (0.0-4.0)
- `image`: Profile picture URL (from Unsplash)

## Features in Detail

### Student Catalog Page
- Grid layout with Bootstrap responsive columns
- Card-based design with hover effects
- Shows first 10 students on load
- "See more" button loads additional 10 students
- Button becomes disabled after all students are shown

### Student Detail Page
- Large profile image
- Complete student information displayed in organized cards
- Clean, professional layout
- Back navigation to catalog

## Deployment

To deploy to Vercel:

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with default settings (Vite project auto-detected)

The application is production-ready and can be deployed to any static hosting service.
