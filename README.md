# MegaBlog (React + Appwrite)

A blog application built with React, Vite, Tailwind CSS, Redux Toolkit, and Appwrite.

## Features

- User authentication (sign up, login, logout)
- Create, edit, delete, and view blog posts
- Upload featured images to Appwrite Storage
- Rich text post editor (TinyMCE)
- Protected routes for authenticated actions

## Tech Stack

- React 18 + Vite 6
- Tailwind CSS
- Redux Toolkit + React Redux
- React Router
- React Hook Form
- Appwrite SDK (`appwrite@^16`)

## Prerequisites

- Node.js 18+ (recommended)
- npm
- An Appwrite project with:
	- Project ID
	- Database ID
	- Collection ID
	- Bucket ID

## Environment Variables

Create a `.env` file in the project root and set:

```bash
cp .env.example .env
```

Then update values in `.env`:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

These values are read in `src/conf/conf.js`.

## Appwrite Setup Checklist

Make sure your Appwrite resources match what the app expects:

- **Database + Collection** for posts with fields used by the app:
	- `title` (string)
	- `content` (string)
	- `featuredImage` (string)
	- `status` (string, e.g. `active` / `inactive`)
	- `userId` (string)
- **Document ID**: app uses the post slug as document ID on create.
- **Storage Bucket** for images.
- **Permissions**: allow authenticated users to create/read/update/delete their data as needed.

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

Note: current ESLint config is strict and may report warnings/errors unrelated to runtime behavior.

## Project Structure (high level)

```
src/
	appwrite/      # Appwrite auth and data services
	Components/    # Reusable UI components
	pages/         # Route-level pages
	store/         # Redux store and auth slice
	conf/          # Environment mapping
```

## Common Issues

- **`this.account.createEmailSession is not a function`**
	- For `appwrite@16`, use `createEmailPasswordSession`.
- **App loads but data is empty**
	- Recheck Appwrite IDs and collection/bucket permissions.
- **Env changes not reflected**
	- Restart the dev server after editing `.env`.

## License

This project is for learning/personal use unless you define a separate license.
