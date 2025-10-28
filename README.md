# Mozzart Live Matches

A modern React application for displaying live sports matches with real-time updates, filtering, sorting, and favorites functionality.

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd Mozzart

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### List of Core Dependencies:

#### **@tanstack/react-query** (v5.90.5)

- Handles API data fetching, caching, and synchronization
- Automatic refetch intervals (every 5 seconds)
- Built-in retry logic
- Optimistic updates and request deduplication
- Solves complex state management for async data

#### **react-window** (v2.2.1)

- Efficient virtualization for large lists (only renders visible items)
- Prevents performance degradation with 1000+ matches
- Maintains smooth scrolling and fast rendering
- Lightweight alternative to react-virtualized

#### **tailwindcss** (v3.4.18)

- Utility-first CSS framework
- Rapid UI development
- Consistent design system
- Small bundle size with purging unused styles

#### **vite** (v7.1.7)

- Fast build tool and dev server
- Hot Module Replacement (HMR) for instant updates
- Optimized production builds

#### **eslint** (v9.36.0)

Code quality and consistency enforcement

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
