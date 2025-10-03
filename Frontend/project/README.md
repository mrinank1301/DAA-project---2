# Combinatorial Optimization Frontend

Modern, interactive frontend for the Combinatorial Optimization API built with Next.js 15, React 19, and Tailwind CSS v4.

## Features

### 🎯 Three Problem Solvers
- **TSP (Traveling Salesman Problem)** - Route optimization
- **Knapsack Problem** - Value maximization with constraints
- **Graph Matching** - Maximum matching in graphs

### ⚡ Five Algorithms Per Problem
1. Greedy - Fast heuristic
2. Dynamic Programming - Optimal with memoization
3. Backtracking - Exhaustive with pruning
4. Branch & Bound - Intelligent pruning
5. Divide & Conquer - Recursive decomposition

### 📊 Algorithm Comparison
- Side-by-side performance analysis
- Visual performance charts
- Best algorithm recommendation
- Detailed metrics breakdown

### ✨ Modern UI/UX
- Beautiful, responsive design
- Real-time API status
- Interactive result visualization
- Example datasets included

## Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Backend API running on http://localhost:8000

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start development server
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
Frontend/project/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home/Dashboard
│   ├── tsp/page.tsx         # TSP solver
│   ├── knapsack/page.tsx    # Knapsack solver
│   ├── graph-matching/page.tsx  # Graph matching solver
│   ├── comparison/page.tsx  # Algorithm comparison
│   ├── layout.tsx           # Root layout with navigation
│   └── globals.css          # Global styles
│
├── components/              # React components
│   └── Navbar.tsx          # Navigation bar
│
├── lib/                     # Utilities and APIs
│   └── api.ts              # Backend API client
│
├── public/                  # Static assets
├── .env.local              # Environment variables
└── package.json            # Dependencies
```

## Configuration

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

For production, update the URL to your deployed backend.

### API Integration

The frontend expects the backend API to be running. By default it connects to `http://localhost:8000`.

To change the API URL:
1. Edit `.env.local`
2. Or set `NEXT_PUBLIC_API_URL` environment variable

## Pages Overview

### Home (/)
- API status indicator
- Problem type cards
- Algorithm overview
- Feature highlights
- Quick navigation

### TSP Solver (/tsp)
- Distance matrix input
- Algorithm selection
- Example datasets
- Tour visualization
- Performance metrics

### Knapsack Solver (/knapsack)
- Item weights/values input
- Capacity configuration
- Algorithm selection
- Selected items display
- Value/weight summary
- Capacity usage chart

### Graph Matching (/graph-matching)
- Adjacency matrix input
- Undirected graph support
- Matched edges display
- Graph statistics
- Performance metrics

### Algorithm Comparison (/comparison)
- Multi-algorithm analysis
- Problem type selection
- JSON data input
- Side-by-side results
- Performance charts
- Best algorithm recommendation

## API Client

The `lib/api.ts` file provides typed functions for all API endpoints:

```typescript
import { solveTSP, solveKnapsack, compareAlgorithms } from '@/lib/api';

// Solve TSP
const result = await solveTSP({
  distance_matrix: [[0,10,15],[10,0,20],[15,20,0]],
  algorithm: 'greedy',
  start_city: 0
});

// Compare algorithms
const comparison = await compareAlgorithms({
  problem_type: 'tsp',
  problem_data: { /* ... */ },
  algorithms: ['greedy', 'dynamic_programming']
});
```

## Technologies

- **Next.js 15.5.4** - React framework with App Router
- **React 19.1.0** - UI library
- **Tailwind CSS 4** - Utility-first CSS
- **TypeScript 5** - Type safety
- **ESLint** - Code linting

## Features in Detail

### Real-time API Status
The home page shows live API connection status with color-coded indicators.

### Example Data
Each solver page includes pre-configured examples:
- Small instances for quick testing
- Medium instances for comparison
- Different problem variants

### Performance Metrics
All results include:
- Execution time (milliseconds)
- Memory usage (MB)
- Iteration count
- Solution quality

### Responsive Design
- Mobile-friendly interface
- Tablet-optimized layouts
- Desktop-enhanced experience

### Error Handling
- Input validation
- API error messages
- User-friendly feedback

## Customization

### Styling
Edit `app/globals.css` for global styles or use Tailwind classes directly in components.

### Colors
The project uses a gradient color scheme:
- Blue/Purple for TSP
- Green/Emerald for Knapsack
- Purple/Pink for Graph Matching

### Adding New Features
1. Create new page in `app/` directory
2. Add API functions to `lib/api.ts`
3. Update navigation in `components/Navbar.tsx`

## Performance

### Optimizations
- Client-side rendering for interactivity
- API calls only on user action
- Responsive images and assets
- Tailwind CSS purging

### Best Practices
- TypeScript for type safety
- Component-based architecture
- Reusable API client
- Clean code structure

## Troubleshooting

### API Connection Failed
- Check if backend is running on port 8000
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check CORS configuration in backend

### Build Errors
- Clear `.next` directory: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Check Node.js version: `node --version`

### TypeScript Errors
- Ensure types are correct in `lib/api.ts`
- Check tsconfig.json configuration
- Run `npm run build` to check for issues

## Development Tips

### Hot Reload
Changes to files automatically reload the page.

### Console Errors
Check browser console for API errors or warnings.

### Network Tab
Use browser DevTools Network tab to debug API calls.

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Manual Deployment
```bash
# Build
npm run build

# Upload .next folder and start
npm start
```

### Environment Variables
Set `NEXT_PUBLIC_API_URL` in your deployment platform.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contributing

1. Follow the existing code style
2. Use TypeScript types
3. Test all changes locally
4. Update documentation

## License

MIT License

## Support

For issues:
1. Check API is running
2. Verify environment variables
3. Review browser console
4. Check network requests

---

Built with ❤️ using Next.js and Tailwind CSS
