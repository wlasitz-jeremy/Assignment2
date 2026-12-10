# App Name: CardFolio
A mobile application for organizing and sorting TCG collections. The application was built with React Expo and integrates features such as Supabase authentication, log-in and sign-up forms, and signout.

## Team: 
    Dylan Carson
    Benjamin Gataric
    Devon Huynh
    Jeremy Wlasitz

## Features:
- Expo / React Native
- Supabase
- Zod
- Navigation

## Test Account
1. If setting up a new SupaBase project, follow the steps below in (Supabase Project Setup) otherwise if connecting to our existing Supabase project using the URL and ANON API KEY provided in the brightspace comment section, use this log-in information as a test account:
  - Email: `wlasitz@gmail.com`
  - Password: `@Kimberley1201`
or create a new account with your own credentials for testing puposes.

## Supabase Project Setup
1. Create a Supabase Project
  - Sign in to the Supabase Dashboard and click **New Project**
  - Name the project, set a database password, choose a region, and create the project

2. Configure Authentication
  - Go to **Authentication** > **Providers** and ensure **Email** is enabled
  - *(Optional for testing)* Expand **Email** and toggle **Confirm email** **OFF** so new accounts can log in immediately without email verification

3. Retrieve API Credentials
  - Go to **Project Settings** > **API**
  - Copy the **Project URL** and **`anon or publishable` API key**

## Setup
1. Clone Repository
    - Open Git Bash in terminal
    - "git clone [repo-url]"
    - "cd [Assignment4]"

2. Install Dependencies
    - Open Git Bash in terminal
    - "npm install"

3. Configure Environment Variables
- Create a `.env` file in the root directory (do not commit this file; ensure `.env` is in/added to `.gitignore`)
- Add your Supabase credentials using the variable names expected by `src/lib/supabase.ts`:
  ```env```
  EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
  EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

## File Structure
src/
  app/                     # Expo Router screens
    _layout.tsx            # Root layout (session check / route protection)
    welcome.tsx            # Landing screen
    login.tsx              # Sign-in screen
    signUp.tsx             # Sign-up screen
    settings.tsx           # Settings (sign-out)
    burgerMainMenu.tsx, CardInfo.tsx, shop.tsx, shopLocation.tsx
    (tabs)/                # Protected area (authenticated users only)
      _layout.tsx
      index.tsx, cardScanner.tsx, universalSearch.tsx
      collections/         # collectionsIndex, decks, explore
  components/              # Reusable UI (AccountForm, NavigationBar, CardBox, etc.)
  constants/               # Theme and static data
  context/
    AuthContext.tsx        # Supabase session state and auth methods
    UserContext.tsx        # User data
  hooks/                   # Theme hooks
  lib/
    supabase.ts            # Supabase client (reads env variables)
    storage.ts             # Session storage helper
  schema/
    authenticationSchema.ts  # Zod schema for sign-in
    registrationSchema.ts    # Zod schema for sign-up