<!-- week 14 -->

How to fix import error when using "@/components" in Next.js
How to store logged-in user data globally using Zustand
How to show login popup on dashboard if user is not logged in
Why Supabase login is showing email not confirmed” and how to fix it
How to keep user logged in even after page refresh
How to handle login state using cookies in frontend
How to fix redirect issue after login in Next.js
How to organize folders properly in Next.js to avoid path errors



<!-- week 15 -->

1. Architected a secure task management flow using Supabase Row Level Security (RLS) to enforce strict user-level data isolation.

2. Implemented client-side state synchronization with backend mutations, ensuring instant UI updates without full page reload (optimistic UI handling).

3. Designed a protected dashboard system using global state (Zustand), preventing unauthorized access and maintaining session persistence across refresh cycles.

4. Integrated Stripe Checkout (Test Mode) using server-side API routes, handling session creation and secure redirection flow.

5. Structured API interaction logic to separate concerns between UI, data layer, and external services (Supabase + Stripe).

6. Handled asynchronous data fetching with proper error control, preventing race conditions and undefined state issues.

7. Refactored TypeScript logic to eliminate unsafe null access patterns (user?.uid vs user!.uid) and ensure type safety across components.

8. Implemented conditional rendering based on authentication state to dynamically control UI access and navigation flow.