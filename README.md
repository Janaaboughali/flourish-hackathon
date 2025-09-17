# Flourish Hackathon Project

A modern web application built with Next.js, TypeScript, and a comprehensive set of tools for data visualization, state management, and UI components.

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Charts**: [Recharts](https://recharts.org)
- **Tables**: [TanStack Table](https://tanstack.com/table)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs)
- **Date Utilities**: [date-fns](https://date-fns.org)
- **CSV Parsing**: [PapaParse](https://www.papaparse.com)
- **Schema Validation**: [Zod](https://zod.dev)

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/
│   ├── ui/             # shadcn/ui components
│   └── features/       # Feature-specific components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configurations
├── stores/             # Zustand state stores
├── types/              # TypeScript type definitions
└── utils/              # Helper utilities
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ (installed via NVM)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Janaaboughali/flourish-hackathon.git
cd flourish-hackathon
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## 📦 Adding shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add table
```

## 🔧 Development Guidelines

### State Management
- Use Zustand for global state management
- Keep component-level state local when possible

### Data Handling
- Use Zod for runtime type validation
- Use PapaParse for CSV file processing
- Use date-fns for date manipulations

### Styling
- Use Tailwind CSS utility classes
- Follow shadcn/ui design patterns
- Maintain consistent spacing and typography

### Components
- Place reusable UI components in `src/components/ui/`
- Place feature-specific components in `src/components/features/`
- Use TypeScript for all components

## 🚀 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with zero configuration

## 📄 License

This project is created for the Flourish Hackathon.
