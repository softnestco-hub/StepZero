<<<<<<< HEAD
# StepZero
=======
# StepZero Architecture

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Database:** Drizzle ORM with SQLite (LibSQL/Turso)
- **Icons:** Lucide React
- **Components:** Custom UI components (inspired by Shadcn/UI)
- **Validation:** Zod
- **IDs:** nanoid

## Directory Structure
- `src/app`: Page routes and layouts.
- `src/components`: UI components.
  - `src/components/ui`: Base UI primitives (Button, Input, Card).
- `src/db`: Database schema and client.
- `src/lib`: Shared utilities.
- `src/types`: TypeScript definitions.
- `src/hooks`: Custom React hooks.

## Database Schema
### Users
- `id`: Primary key (nanoid)
- `email`: Unique email
- `password`: Hashed password
- `timestamps`: Created at, Updated at

### Ideas
- `id`: Primary key (nanoid)
- `userId`: Foreign key to Users
- `title`: Idea title
- `description`: Short description
- `niche`: Optional niche
- `timeAvailable`: Time available per week
- `simplifiedIdea`: AI generated simplified idea
- `firstAction`: AI generated first action
- `sevenDayPlan`: AI generated 7-day plan (JSON)
- `successMetric`: AI generated success metric
- `notNowList`: AI generated "not now" list (JSON)
- `status`: Not started / In progress / Completed
- `timestamps`: Created at, Updated at
>>>>>>> 57d0137 (Initial MVP commit)
