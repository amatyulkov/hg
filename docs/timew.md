## Timewarrior Frontend Plan for Next.js PWA (Updated for Existing Project)

### 1. Assess Current Project Structure
- Confirm existing Next.js app structure and version
- Identify existing components/pages that can be reused
- Check for existing PWA setup in `next.config.js` and `public/manifest.json`

### 2. PWA Configuration (if not already implemented)
- Add PWA optimizations to `next.config.js`:
  ```js
  module.exports = {
    pwa: {
      disable: false,
      register: true,
      skipWaiting: true
    }
  };
  ```
- Create/update `public/manifest.json` with appropriate PWA metadata
- Ensure service workers are registered correctly

### 3. Timewarrior Integration
- Create API routes in `pages/api/timew/*` if not already present
- Example: `pages/api/timew/start.ts` to call `timew start`
- Use `child_process` in API routes to execute CLI commands securely:
  ```ts
  import { exec } from 'child_process';
  export default async function handler(req, res) {
    exec('timew start', (error, stdout, stderr) => {
      // Handle CLI output and errors
    });
  }
  ```
- Add error handling and input sanitization for all CLI interactions

### 4. State Management
- Use existing App Directory structure or create `app/(timew)/layout.tsx`
- Implement local storage syncing via `useLocalStorage` hook if not already present
- Add global state for active timers and projects using React Context or Zustand

### 5. Feature Implementation (Building on Existing Components)
- Enhance existing timer UI with start/stop/pause controls if not already present
- Extend project management interface to integrate with Timewarrior's data model
- Add statistics dashboard with time tracking visualizations
- Implement offline support with service worker caching

### 6. Mobile Optimization
- Add responsive design for mobile views (update existing CSS)
- Implement push notifications for timer alerts using `@react-native-community/push-notification` or similar
- Ensure PWA works offline with cached data using `workbox` strategies

### 7. Security Considerations
- Sanitize all CLI command inputs in API routes
- Use API routes as middleware for all CLI interactions
- Implement authentication for sensitive operations if needed

### 8. Deployment
- Build for production: `npm run build`
- Deploy to Vercel with PWA support
- Test on mobile devices with Safari and Chrome