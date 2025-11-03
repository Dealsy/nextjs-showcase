# Next.js 16 & React 19.2 Showcase App - Implementation Plan

## Overview
A multi-page showcase application demonstrating the latest features in Next.js 16 and React 19.2. Each page will focus on a specific feature with interactive examples, code snippets, and explanations.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout with navigation
│   ├── page.tsx                      # Home page with feature overview
│   ├── globals.css                   # Global styles (Tailwind v4)
│   │
│   ├── features/
│   │   ├── layout.tsx                # Features section layout
│   │   │
│   │   ├── cache-components/         # Next.js 16: Cache Components
│   │   │   └── page.tsx
│   │   │
│   │   ├── proxy/                    # Next.js 16: proxy.ts (middleware)
│   │   │   └── page.tsx
│   │   │
│   │   ├── enhanced-routing/         # Next.js 16: Enhanced Routing
│   │   │   └── page.tsx
│   │   │
│   │   ├── caching-apis/             # Next.js 16: Improved Caching APIs
│   │   │   └── page.tsx
│   │   │
│   │   ├── turbopack/                # Next.js 16: Turbopack (dev experience)
│   │   │   └── page.tsx
│   │   │
│   │   ├── activity/                 # React 19.2: Activity Component
│   │   │   └── page.tsx
│   │   │
│   │   ├── useEffect-event/          # React 19.2: useEffectEvent Hook
│   │   │   └── page.tsx
│   │   │
│   │   └── view-transitions/         # React 19.2: View Transitions
│   │       └── page.tsx
│   │
│   └── components/
│       ├── navigation/
│       │   ├── main-nav.tsx          # Main navigation component
│       │   └── feature-card.tsx      # Feature card for home page
│       │
│       ├── showcase/
│       │   ├── code-block.tsx        # Shiki-powered syntax highlighting component
│       │   ├── feature-explanation.tsx # Feature explanation section
│       │   └── interactive-demo.tsx  # Interactive demo wrapper
│       │
│       ├── ui/                       # Shadcn UI components
│       │   ├── button.tsx            # (install via shadcn CLI as needed)
│       │   ├── card.tsx              # (install via shadcn CLI as needed)
│       │   ├── badge.tsx             # (install via shadcn CLI as needed)
│       │   └── ...                   # Other Shadcn components as needed
│       │
│       └── features/
│           ├── cache-demo.tsx        # Cache Components demo
│           ├── routing-demo.tsx     # Enhanced routing demo
│           ├── activity-demo.tsx    # Activity component demo
│           ├── effect-event-demo.tsx # useEffectEvent demo
│           └── view-transition-demo.tsx # View Transitions demo
│
├── lib/
│   └── utils.ts                      # Shadcn utility functions (already exists)
│
├── utils/
│   └── constants.ts                  # Feature metadata and constants
│
└── proxy.ts                          # Next.js 16: proxy.ts example
```

## Feature Pages Breakdown

### 1. Home Page (`/`)
**Purpose**: Landing page with overview of all features

**Content**:
- Hero section introducing Next.js 16 & React 19.2
- Grid of feature cards linking to each showcase page
- Brief description of each feature
- Visual indicators (badges/icons) for Next.js vs React features

**Components**:
- `FeatureCard` - Reusable card component
- `MainNav` - Navigation header

---

### 2. Cache Components (`/features/cache-components`)
**Next.js 16 Feature**

**Implementation Approach**: Server Components + Server Actions (no API routes)

**Demonstrations**:
- Enable `cacheComponents: true` in `next.config.ts`
- Show `"use cache"` directive in action
- Demonstrate Partial Pre-Rendering (PPR) with Suspense boundaries
- Compare cached vs non-cached component performance
- Show automatic cache key generation

**Interactive Examples**:
- **Cached Server Component**: Fetch data with `"use cache"` directive
- **Non-cached Server Component**: Dynamic component side-by-side comparison
- **Server Action for Revalidation**: Button to trigger cache invalidation via Server Action
- Real-time cache status indicator showing render times

**Server Components**:
- `CachedDataComponent` - Uses `"use cache"` to cache fetched data
- `DynamicDataComponent` - Non-cached version for comparison
- `CacheStatusDisplay` - Shows cache hit/miss and render timing

**Server Actions**:
- `revalidateCacheAction` - Server Action that triggers cache revalidation
- `updateCacheAction` - Server Action demonstrating `updateTag()` usage

**Code Examples**:
- Basic `"use cache"` usage in Server Components
- Cache with Suspense boundaries
- Server Actions for cache invalidation
- Cache tag management patterns

---

### 3. Proxy (`/features/proxy`)
**Next.js 16 Feature** (formerly middleware.ts)

**Demonstrations**:
- Show `proxy.ts` file in action
- Request interception examples
- Network boundary clarification
- Comparison with old middleware.ts approach

**Interactive Examples**:
- Route redirection based on request
- Request header modification
- A/B testing simulation
- Geo-based routing example

**Code Examples**:
- Basic proxy.ts setup
- Request/response manipulation
- Cookie-based routing logic

---

### 4. Enhanced Routing (`/features/enhanced-routing`)
**Next.js 16 Feature**

**Demonstrations**:
- Layout deduplication in action
- Incremental prefetching behavior
- Multiple links with shared layouts
- Prefetch cancellation on scroll

**Interactive Examples**:
- Grid of product cards (50+ links) showing layout deduplication
- Scrollable list demonstrating prefetch cancellation
- Hover prefetching visualization
- Network tab comparison showing reduced bundle sizes

**Code Examples**:
- Link prefetching configuration
- Layout structure examples
- Prefetch cache behavior

---

### 5. Improved Caching APIs (`/features/caching-apis`)
**Next.js 16 Feature**

**Implementation Approach**: Server Components + Server Actions (no API routes)

**Demonstrations**:
- `updateTag()` for read-your-writes consistency
- `revalidateTag()` with cacheLife profiles
- Tag-based cache invalidation
- Stale-while-revalidate patterns

**Interactive Examples**:
- **Form Component**: Server Action form submission that updates cache tags using `updateTag()`
- **Revalidation Controls**: Buttons triggering `revalidateTag()` with different cacheLife profiles
- Cache tag visualization showing active tags
- Real-time cache status display

**Server Components**:
- `TaggedDataComponent` - Server Component that fetches data with cache tags
- `CacheTagDisplay` - Visual representation of active cache tags
- `DataDisplay` - Shows data that can be invalidated via tags

**Server Actions**:
- `updateDataAction` - Uses `updateTag()` for read-your-writes consistency
- `revalidateWithProfileAction` - Demonstrates `revalidateTag()` with different profiles
- `revalidateImmediateAction` - Shows immediate revalidation pattern

**Code Examples**:
- `updateTag()` usage in Server Actions
- `revalidateTag()` with cacheLife profiles
- Tag management patterns in Server Components

---

### 6. Turbopack (`/features/turbopack`)
**Next.js 16 Feature** (Developer Experience)

**Demonstrations**:
- Build performance comparison (if possible)
- Fast Refresh speed demonstration
- File system caching benefits
- Development vs production build times

**Interactive Examples**:
- Live code editing with Fast Refresh
- Build time metrics display
- File system cache status
- Bundle size comparisons

**Code Examples**:
- Turbopack configuration
- File system cache setup
- Migration from webpack

**Note**: This is more of an informational/educational page since we can't easily demonstrate build times interactively in the browser.

---

### 7. Activity Component (`/features/activity`)
**React 19.2 Feature**

**Demonstrations**:
- `<Activity>` component visibility control
- Pre-rendering hidden content
- Activity prioritization
- Performance impact visualization

**Interactive Examples**:
- Toggle between visible/hidden activities
- Multiple activities with different priorities
- Performance metrics comparison
- Real-time rendering visualization

**Code Examples**:
- Basic Activity usage
- Activity with children
- Priority management
- Integration with routing

---

### 8. useEffectEvent Hook (`/features/use-effect-event`)
**React 19.2 Feature**

**Demonstrations**:
- Event handlers in effects without re-runs
- Comparison with traditional useEffect patterns
- Dependency management improvements
- Performance benefits

**Interactive Examples**:
- Real-time data subscription demo
- Window resize handler example
- Network status listener
- Comparison: useEffectEvent vs useEffect side-by-side

**Code Examples**:
- Basic useEffectEvent usage
- Event subscription patterns
- Dependency optimization examples
- Migration from useEffect

---

### 9. View Transitions (`/features/view-transitions`)
**React 19.2 Feature**

**Demonstrations**:
- Smooth page transitions
- Element transitions between routes
- Shared element transitions
- Transition customization

**Interactive Examples**:
- Image gallery with transitions
- Card-to-detail page transitions
- List-to-detail view transitions
- Custom transition animations

**Code Examples**:
- Basic view transition setup
- Transition configuration
- Shared element transitions
- CSS integration

---

## Technical Implementation Details

### Configuration Updates

**next.config.ts**:
```typescript
const nextConfig: NextConfig = {
  reactCompiler: true,                    // Already enabled
  cacheComponents: true,                  // Enable Cache Components
  experimental: {
    turbopackFileSystemCacheForDev: true, // Enable FS caching
  },
};
```

### Required Dependencies
- All core dependencies already installed (Next.js 16, React 19.2)
- **Shadcn UI**: Already configured (components.json present)
  - Install components as needed via: `npx shadcn@latest add [component-name]`
  - Common components to install: `button`, `card`, `badge`, `tabs`, `dialog`, `toast`
- **Shiki**: Already installed (v3.14.0) for SSR syntax highlighting
  - Use for code block component (see Code Block Component section below)

### Code Block Component (Shiki)
Create a reusable Server Component for syntax highlighting using Shiki:

**File**: `src/components/showcase/code-block.tsx`

**Features**:
- Server-side rendering (zero JavaScript shipped)
- Support for multiple languages (TypeScript, TSX, JavaScript, CSS, etc.)
- Dark/light theme support (matches app theme)
- Copy-to-clipboard functionality (client component wrapper)
- Line numbers (optional)
- Highlighted lines (optional)

**Implementation Approach**:
- Server Component uses Shiki to generate highlighted HTML
- Client Component wrapper adds copy functionality
- Integrates with Tailwind v4 for styling
- Uses Shadcn Button component for copy button

**Usage Example**:
```tsx
<CodeBlock 
  code={codeString} 
  language="tsx" 
  showLineNumbers 
  highlightedLines={[5, 10]}
/>
```

### Navigation Component
- Responsive navigation menu using Shadcn components
- Active route highlighting
- Smooth transitions between pages
- Mobile-friendly hamburger menu (install `sheet` component from Shadcn)

### UI/UX Considerations
- Consistent design system using Tailwind v4
- **Shadcn UI Components**: Use Shadcn components for consistent design
  - Cards for feature sections
  - Buttons for interactions
  - Badges for feature tags (Next.js vs React)
  - Tabs for organizing multiple demos
  - Toast notifications for feedback
- Dark mode support (already configured)
- Loading states for async operations (use Suspense boundaries)
- Error boundaries for demos
- Clear visual hierarchy
- Code examples with Shiki highlighting and copy-to-clipboard
- Interactive demos with clear instructions

### Performance Optimizations
- Use Cache Components where appropriate
- Implement proper Suspense boundaries
- Optimize images with next/image
- Lazy load demo components where possible

## Development Phases

### Phase 1: Foundation
1. Update `next.config.ts` with Cache Components
2. Install required Shadcn components (`button`, `card`, `badge`, `tabs`, `sheet` for mobile nav)
3. Create Shiki-powered `CodeBlock` component
4. Create navigation component using Shadcn
5. Build home page with feature cards
6. Set up basic layout structure

### Phase 2: Next.js 16 Features
1. **Cache Components page**
   - Create Server Components with `"use cache"` directive
   - Create Server Actions for revalidation
   - Demonstrate PPR with Suspense
2. **Proxy page** (create proxy.ts)
3. **Enhanced Routing page**
4. **Caching APIs page**
   - Create Server Components fetching with cache tags
   - Create Server Actions using `updateTag()` and `revalidateTag()`
5. **Turbopack informational page**

### Phase 3: React 19.2 Features
1. Activity Component page
2. useEffectEvent page
3. View Transitions page

### Phase 4: Polish
1. **Code highlighting**: Already using Shiki (completed in Phase 1)
2. Improve UI/UX consistency with Shadcn components
3. Add loading states with Suspense boundaries
4. Implement error boundaries for demos
5. Mobile responsiveness testing
6. Performance optimization
7. Add toast notifications for user feedback

## Success Criteria
- Each feature has a dedicated, interactive page
- Code examples are clear and copyable
- Demos are functional and educational
- Navigation is intuitive
- App is performant and responsive
- All Next.js 16 and React 19.2 major features are showcased

## Notes
- **Server Components/Server Actions**: All caching demos use Server Components and Server Actions instead of API routes for better Next.js 16 alignment
- **Shiki Integration**: Code highlighting is done server-side with Shiki (zero runtime JS for highlighting)
- **Shadcn Components**: Install components as needed via CLI - don't create barrel files
- Some features (like Turbopack build times) are harder to demonstrate interactively and may be more informational
- View Transitions may require browser feature detection
- Cache Components require enabling in config before use
- Proxy.ts replaces middleware.ts but middleware.ts still works (deprecated)
- Server Actions must be in files marked with `"use server"` directive

