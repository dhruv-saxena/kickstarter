# React Prototyping Boilerplate

A complete, production-ready boilerplate for rapid prototyping with React, Vite, Tailwind CSS, shadcn/ui, and React Router.

## ✨ Features

- ⚡️ **Vite** - Fast build tool and dev server
- ⚛️ **React 19** - Latest React with modern features
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧩 **shadcn/ui** - High-quality, customizable UI components
- 🔄 **React Router** - Client-side routing
- 📝 **React Hook Form + Zod** - Form validation
- 📊 **Mock Data** - Pre-built sample data for prototyping

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

1. Clone this repository or use it as a template
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

That's it! You should see the application running.

## 📁 Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
│       ├── button.jsx
│       ├── input.jsx
│       ├── card.jsx
│       ├── dialog.jsx
│       ├── form.jsx
│       ├── label.jsx
│       ├── tabs.jsx
│       └── select.jsx
├── pages/               # Page components
│   ├── Home.jsx
│   └── MultiStepForm.jsx
├── utils/               # Utility functions and mock data
│   └── mockData.js
├── lib/
│   └── utils.js         # Helper functions (cn utility)
├── App.jsx              # Main app with routing
└── main.jsx            # Entry point
```

## 🧩 Available Components

This boilerplate includes the following shadcn/ui components:

- **Button** - Customizable button with variants
- **Input** - Form input field
- **Card** - Container with header, content, and footer
- **Dialog** - Modal dialogs
- **Form** - Form components with validation
- **Label** - Form labels
- **Tabs** - Tabbed interface
- **Select** - Dropdown select

### Adding More Components

To add more shadcn/ui components:

1. Browse available components at [ui.shadcn.com](https://ui.shadcn.com)
2. Manually copy the component code to `src/components/ui/`
3. Install any required dependencies

## 📊 Mock Data

The boilerplate includes mock data in `src/utils/mockData.js`:

- **mockUsers** - Sample user profiles
- **mockCompanies** - Sample company data
- **mockProjects** - Sample project data
- **industries** - List of industries
- **roles** - List of job roles

Use this data for quick prototyping without needing a backend.

## 🛣️ Routing

React Router is configured in `App.jsx`. Current routes:

- `/` - Home page with overview
- `/form` - Multi-step form example

### Adding New Routes

1. Create a new page in `src/pages/`
2. Import it in `App.jsx`
3. Add a new `<Route>` component:

```jsx
<Route path="/your-path" element={<YourPage />} />
```

## 🎨 Styling

### Tailwind CSS

This project uses Tailwind CSS for styling. The configuration is in `tailwind.config.js`.

### Custom Theme

The theme uses CSS variables defined in `src/index.css`. You can customize:

- Colors (primary, secondary, accent, etc.)
- Border radius
- Dark mode colors

### Dark Mode

Dark mode is configured and ready to use. Add the `dark` class to the root element to enable it:

```jsx
<html className="dark">
```

## 📝 Forms

The multi-step form example (`src/pages/MultiStepForm.jsx`) demonstrates:

- Form validation with Zod schemas
- Multi-step form with tabs
- Form state management
- Error handling
- Custom form components

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, ready to deploy.

## 📦 Adding Dependencies

### UI Components

To add more shadcn/ui components, manually copy them from [ui.shadcn.com](https://ui.shadcn.com) to `src/components/ui/`.

### Other Packages

```bash
npm install package-name
```

## 🎯 Use Cases

This boilerplate is perfect for:

- Quick prototypes and MVPs
- Proof of concepts
- Design system development
- Learning React and modern web development
- Hackathons and time-constrained projects

## 🔍 Path Aliases

The `@/` alias is configured to point to the `src/` directory:

```jsx
import { Button } from "@/components/ui/button"
import { mockUsers } from "@/utils/mockData"
```

## 💡 Tips

1. **Component Organization**: Keep reusable components in `src/components/` and page-specific components in the page files
2. **State Management**: For complex state, consider adding Zustand or Redux
3. **API Integration**: Replace mock data with real API calls as needed
4. **Type Safety**: Consider migrating to TypeScript for better type safety
5. **Testing**: Add testing with Vitest and React Testing Library

## 🤝 Contributing

This is a boilerplate template. Feel free to customize it for your needs!

## 📄 License

MIT License - feel free to use this for any project!

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

---

**Happy Prototyping! 🚀**
