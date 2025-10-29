# 📋 Jira Clone - Kanban Board

A modern, responsive Jira-style kanban board built with React, TypeScript, and Redux. Features
drag-and-drop functionality, task management, and a beautiful UI powered by shadcn/ui components.

![Jira Clone](https://img.shields.io/badge/React-19.1.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.9.2-purple)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.1.16-teal)

## ✨ Features

- 🎯 **Kanban Board**: Four-column layout (To Do, In Progress, In Review, Done)
- 🖱️ **Drag & Drop**: Seamless task movement between columns and reordering within columns
- ➕ **Task Creation**: Add new tasks with form validation
- 🎨 **Modern UI**: Beautiful interface built with shadcn/ui components
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- ⚡ **Real-time Updates**: Instant UI updates with Redux state management
- 🏷️ **Task Details**: Priority levels, assignees, tags, and descriptions
- 🎭 **Visual Feedback**: Smooth animations and hover effects

## 🛠️ Tech Stack

### Frontend

- **React 19.1.1** - Latest React with concurrent features
- **TypeScript 5.9.3** - Type safety and better developer experience
- **Vite 7.1.7** - Lightning-fast build tool and dev server
- **Tailwind CSS 4.1.16** - Utility-first CSS framework

### State Management

- **Redux Toolkit 2.9.2** - Efficient Redux state management
- **React Redux 9.2.0** - React bindings for Redux

### UI Components

- **shadcn/ui** - High-quality, accessible React components
- **Radix UI** - Unstyled, accessible components
- **Lucide React** - Beautiful SVG icons
- **Class Variance Authority** - Component variant styling

### Drag & Drop

- **@dnd-kit/core** - Modern drag and drop library
- **@dnd-kit/sortable** - Sortable functionality
- **@dnd-kit/utilities** - Utility functions for dnd-kit

### Forms & Validation

- **React Hook Form 7.65.0** - Performant forms with easy validation
- **Zod 4.1.12** - TypeScript-first schema validation
- **@hookform/resolvers** - Resolvers for popular validation libraries

### Development Tools

- **ESLint 9.36.0** - Code linting and formatting
- **Prettier 3.6.2** - Code formatting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd jiraclone
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser** Navigate to `http://localhost:3000`

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── AddTaskDialog.tsx # Task creation dialog
│   ├── Board.tsx        # Main kanban board
│   ├── Column.tsx       # Board column component
│   └── TaskCard.tsx     # Individual task card
├── hooks/               # Custom React hooks
│   └── redux.ts         # Typed Redux hooks
├── store/               # Redux store configuration
│   ├── boardSlice.ts    # Board state management
│   └── index.ts         # Store setup
├── types/               # TypeScript type definitions
│   └── index.ts         # App-wide types
├── App.tsx              # Main app component
└── main.tsx             # App entry point
```

## 🎮 Usage

### Adding Tasks

1. Click the "Add a card" button in any column
2. Fill out the task form with:
   - **Title**: Brief task description
   - **Description**: Detailed task information
   - **Priority**: Low, Medium, High, or Urgent
   - **Assignee**: Person responsible for the task
   - **Tags**: Comma-separated labels
3. Click "Create Task" to add to the board

### Moving Tasks

- **Drag and Drop**: Click and drag any task card to move it
- **Between Columns**: Drop tasks in different columns to change status
- **Within Columns**: Reorder tasks by dropping them in new positions
- **Visual Feedback**: Blue highlight shows valid drop zones

### Task Information

Each task card displays:

- **Title** and **Description**
- **Priority Badge** with color coding
- **Tags** as outlined badges
- **Assignee Avatar** with initials
- **Unique Task ID** for reference

## 🎨 Customization

### Adding New Columns

1. Update the `initialState` in `src/store/boardSlice.ts`
2. Add new column to `columns` object and `columnOrder` array
3. Update the `columnColors` in `src/components/Column.tsx`

### Styling

- Modify Tailwind classes in components
- Update color schemes in component files
- Customize animations by adjusting transition durations

### Priority Levels

Update priority colors in `src/components/TaskCard.tsx`:

```typescript
const priorityColors = {
  low: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800',
};
```

## 🔧 Development

### Code Quality

- **ESLint**: Configured with React and TypeScript rules
- **Prettier**: Automatic code formatting with Tailwind CSS class sorting
- **TypeScript**: Strict type checking enabled
- **Git Hooks**: Pre-commit hooks for code quality (optional)

### State Management

The app uses Redux Toolkit with the following structure:

- **Board Slice**: Manages tasks, columns, and their relationships
- **Actions**: `moveTask`, `reorderTask`, `addTask`, `updateTask`, `deleteTask`
- **Selectors**: Access board state in components
- **Typed Hooks**: `useAppDispatch` and `useAppSelector`

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [dnd-kit](https://dndkit.com/) for the excellent drag and drop functionality
- [Redux Toolkit](https://redux-toolkit.js.org/) for simplified Redux state management
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

Built with ❤️ using React, TypeScript, and modern web technologies.
