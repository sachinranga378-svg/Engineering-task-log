# Engineering Task Log

A real-time, full-stack task management application designed for engineers to track experiments and project milestones with priority-based organization.

## Key Features
* **Real-time CRUD:** Create, Read, Update, and Delete tasks with direct Supabase database integration.
* **Smart Organization:** Auto-sorting tasks by priority (High, Medium, Low) and filtering by category.
* **Seamless UX:** In-place task editing and status toggling for a streamlined workflow.
* **Responsive UI:** Built with React and TypeScript.

## Tech Stack
* **Framework:** Next.js
* **Database & API:** Supabase (PostgreSQL)
* **Language:** TypeScript

## Technical Challenges Overcome
* **API Schema Synchronization:** Resolved database-to-API cache inconsistencies by managing PostgREST definitions to ensure reliable data operations.
* **State Management:** Orchestrated complex React state transitions between view and edit modes for a seamless user experience.
* **Algorithmic Sorting:** Implemented custom sorting logic to prioritize engineering workflows effectively.

## Getting Started
1. Clone the repository.
2. Install dependencies: `npm install`
3. Create a `.env.local` file and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key