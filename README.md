# Help Study Abroad - Frontend Technical Assessment

A modern web application built with Next.js, Material-UI, Zustand, and DummyJSON API.

## Features

- ✅ Authentication with NextAuth and DummyJSON
- ✅ Protected routes for authenticated users
- ✅ Users list with pagination and search
- ✅ User detail view with comprehensive information
- ✅ Products list with pagination, search, and category filters
- ✅ Product detail view with image carousel
- ✅ Responsive design using Material-UI
- ✅ State management with Zustand
- ✅ Client-side caching for API responses
- ✅ Performance optimizations with React.memo, useCallback, useMemo

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **API**: DummyJSON (https://dummyjson.com)
- **HTTP Client**: Axios
- **Language**: TypeScript

## Why Zustand?

Zustand was chosen for state management because:

1. **Simplicity**: Minimal boilerplate compared to Redux
2. **Small footprint**: Lightweight bundle size (~1kB)
3. **Built-in async actions**: Easy to handle API calls without middleware
4. **Flexible**: Can work with or without middleware (persist, devtools)
5. **Perfect for medium apps**: Ideal for applications of this size

## Caching Strategy

I implemented a simple but effective in-memory caching strategy:

- **Cache Key**: Based on query parameters (limit, skip, search, category)
- **Cache Check**: Before API calls, check if data exists in cache
- **Cache Storage**: In-memory cache within Zustand store
- **Benefits**:
  - Reduces network requests
  - Provides instant data for repeated queries
  - Improves user experience with faster load times
  - Prevents unnecessary API calls

## Performance Optimizations

- **React.memo**: Prevents unnecessary re-renders of components
- **useCallback**: Memoizes functions to prevent recreation
- **useMemo**: Memoizes expensive computations
- **Debounced Search**: Prevents too many API calls during typing
- **API-side Pagination**: Loads only required data instead of entire lists

## API Endpoints Used

All required DummyJSON API endpoints are implemented:

### Authentication
- `POST /auth/login` - User authentication

### Users
- `GET /users?limit={limit}&skip={skip}` - List users with pagination
- `GET /users/search?q={query}` - Search users
- `GET /users/{id}` - Get single user details

### Products
- `GET /products?limit={limit}&skip={skip}` - List products with pagination
- `GET /products/search?q={query}` - Search products
- `GET /products/category/{category}?limit={limit}&skip={skip}` - Filter by category
- `GET /products/{id}` - Get single product details
- `GET /products/categories` - Get all product categories

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/help-study-abroad.git
cd help-study-abroad
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

No environment variables are required. The application uses the public DummyJSON API which doesn't require authentication for the endpoints used.

**Note**: The authentication token from DummyJSON login is stored in localStorage for API interceptors, but this is handled automatically by the application.