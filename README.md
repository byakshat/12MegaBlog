# MegaBlog

A blog app where anyone can read posts and logged-in users can write their own.

Live: https://12-mega-blog-gray.vercel.app

## What it does

- Sign up, log in, log out
- Write a post with a rich text editor and a cover image
- Save a post as a draft (only you can see it) or publish it
- Edit and delete your own posts
- Search posts and sort by newest or oldest
- My posts page with your published posts and drafts

## Stack

React 19, Vite, Redux Toolkit, React Router, React Hook Form, Tailwind CSS, TinyMCE, Appwrite (auth, database, storage).

## Run it locally

```bash
npm install
cp .env.sample .env
npm run dev
```

Fill `.env` with your own Appwrite project values.

```bash
npm test        # unit tests
npm run lint
npm run build
```

## Appwrite setup

Table `posts` with these columns (all required text):

`title`, `content`, `featuredImage`, `status`, `userId`

Permissions matter here, because the browser talks to Appwrite directly:

- Table: turn on **Row level security**. Give **All users** only **Create**.
- Bucket: turn on **File level security**. Give **All users** only **Create**.
- Apps: register `localhost` and your deployed hostname as web apps.

Each post then gets its own permissions when it is saved: a published post can be read by anyone, a draft only by its author, and only the author can update or delete it.

## Notes

- Post HTML is sanitised with DOMPurify before it is shown.
- `vercel.json` sends every route to `index.html` so refreshing a post page works.
