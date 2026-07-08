# Blog CMS — Full Stack Internship Project

A full-featured Content Management System with a public blog frontend and protected admin panel.

**Tech Stack:** React + Vite (frontend) | Node.js + Express (backend) | MongoDB (database) | JWT (authentication)

---

## Features

**Public**
- Home page with hero section and latest posts
- Blog listing with pagination, search, and category/tag filters
- Single blog page with reading time, view counter, and SEO meta tags
- Category and tag filter pages

**Admin (Protected)**
- JWT authentication with email verification and password reset
- Dashboard with stats (total blogs, published, drafts, views)
- Blog CRUD with React-Quill rich text editor
- Cover image upload
- Category management
- Tag management
- Draft/publish workflow

**Security**
- JWT-based stateless authentication
- bcrypt password hashing (10 rounds)
- Rate limiting on auth routes (10 requests per 15 minutes)
- Input validation (Joi schemas on all endpoints)
- HTML sanitization (sanitize-html on blog content)
- Helmet security headers
- Multer MIME type validation and size limits for uploads

---

## Project Structure

```
├── client/                      # React + Vite frontend
│   └── src/
│       ├── api/                 # Axios API modules
│       ├── components/          # Reusable UI components
│       │   ├── blog/            # BlogCard, RichTextEditor
│       │   ├── common/          # Pagination, ProtectedRoute, SeoMeta, Skeleton
│       │   └── layout/          # AdminLayout, PublicLayout
│       ├── context/             # AuthContext
│       ├── hooks/               # useAuth
│       ├── pages/
│       │   ├── admin/           # DashboardPage, BlogListAdmin, CreateBlogPage, EditBlogPage, CategoryAdminPage, TagAdminPage
│       │   ├── auth/            # LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage, VerifyEmailPage
│       │   └── public/          # HomePage, BlogListPage, SingleBlogPage, CategoryPage, TagPage, NotFoundPage
│       ├── routes/              # AppRoutes
│       └── utils/               # constants (imageUrl helper)
│
├── server/                      # Express + Mongoose backend
│   └── src/
│       ├── config/              # env.js (env validator), db.js (MongoDB connection)
│       ├── controllers/         # auth, blog, category, tag, dashboard
│       ├── middleware/           # authMiddleware (JWT), validateMiddleware (Joi), uploadMiddleware (multer)
│       ├── models/              # User, Blog, Category, Tag
│       ├── routes/              # Routes for each resource
│       ├── seed/                # seedAdmin.js (creates pre-verified admin)
│       ├── utils/               # generateToken, hashToken, sendEmail, emailTemplates
│       └── validators/          # Joi schemas for auth, blog, category, tag
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### 1. Clone and Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install --legacy-peer-deps
```

### 2. Environment Variables

Copy the example env files and fill in your values:

```bash
# Server
cp server/.env.example server/.env

# Client
cp client/.env.example client/.env
```

**Server `.env`:**

| Variable | Description | Default |
|---|---|---|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | _(required)_ |
| `JWT_SECRET` | JWT signing secret | _(required, use a long random string)_ |
| `JWT_EXPIRES_IN` | Token expiry | `7d` |
| `ADMIN_NAME` | Seed admin name | `Admin` |
| `ADMIN_EMAIL` | Seed admin email | _(required)_ |
| `ADMIN_PASSWORD` | Seed admin password | _(required, min 8 chars)_ |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `MAX_UPLOAD_SIZE_MB` | Max upload file size | `5` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | SMTP username | _(for email features)_ |
| `SMTP_PASS` | SMTP password or app password | _(for email features)_ |
| `SMTP_FROM` | From address for emails | `"Blog CMS" <noreply@blogcms.com>` |

**Client `.env`:**

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api/v1` |
| `VITE_UPLOAD_URL` | Static uploads URL | `http://localhost:5000/uploads` |

> **SMTP Notes:** For development, use [Mailtrap](https://mailtrap.io/) to catch emails without sending to real inboxes. For Gmail, generate an [App Password](https://myaccount.google.com/apppasswords).

### 3. Seed Admin User

```bash
cd server
npm run seed
```

This creates one admin user with the credentials from your `.env` file (pre-verified, skips email verification).

### 4. Start Development

```bash
# Terminal 1 — Server (port 5000)
cd server
npm run dev

# Terminal 2 — Client (port 5173)
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) for the public blog. Navigate to [http://localhost:5173/admin](http://localhost:5173/admin) and log in with your seeded admin credentials.

---

## API Endpoints

**Base URL:** `http://localhost:5000/api/v1`
**Auth Header:** `Authorization: Bearer <token>`

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register new user (sends verification email) |
| POST | `/auth/login` | Public | Login, returns JWT token |
| POST | `/auth/verify-email` | Public | Verify email with token |
| POST | `/auth/resend-verification` | Public | Resend verification email |
| POST | `/auth/forgot-password` | Public | Request password reset link |
| POST | `/auth/reset-password` | Public | Reset password with token |
| GET | `/auth/me` | Admin | Get current user profile |
| POST | `/auth/change-password` | Admin | Change password (requires current password) |

### Blogs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/blogs` | Public | List published blogs (paginated, filterable) |
| GET | `/blogs/:slug` | Public | Get single blog by slug (increments views) |
| GET | `/blogs/admin/all` | Admin | List all blogs (drafts + published) |
| POST | `/blogs` | Admin | Create blog |
| PUT | `/blogs/:id` | Admin | Update blog |
| DELETE | `/blogs/:id` | Admin | Delete blog |
| PATCH | `/blogs/:id/status` | Admin | Toggle draft/published |

**Query params for GET /blogs:** `page` (default 1), `limit` (default 10), `search` (full-text), `category` (ObjectId), `tag` (ObjectId), `sort` (default `-publishedAt`)

### Categories

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/categories` | Public | List all categories |
| GET | `/categories/:slug` | Public | Get single category |
| POST | `/categories` | Admin | Create category |
| PUT | `/categories/:id` | Admin | Update category |
| DELETE | `/categories/:id` | Admin | Delete category |

### Tags

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/tags` | Public | List all tags |
| GET | `/tags/:slug` | Public | Get single tag |
| POST | `/tags` | Admin | Create tag |
| PUT | `/tags/:id` | Admin | Update tag |
| DELETE | `/tags/:id` | Admin | Delete tag |

### Dashboard

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/dashboard/stats` | Admin | Get blog statistics |

### Upload

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/upload` | Admin | Upload image (multipart/form-data, field: `image`) |

### Response Format

```json
{
  "success": true,
  "data": { ... },
  "meta": { "page": 1, "limit": 10, "total": 42, "pages": 5 }
}
```

Error format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error 1", "Validation error 2"]
}
```

---

## Authentication Flow

1. User registers → server creates user with `isVerified: false`, sends verification email with 24h token
2. User clicks verification link → `POST /auth/verify-email` → `isVerified: true`
3. User logs in → server returns JWT (7-day expiry) — **blocks unverified users with 403**
4. Client stores token in `localStorage`, attaches via Axios interceptor
5. Forgot password → `POST /auth/forgot-password` → sends reset link (15 min expiry)
6. Reset password → `POST /auth/reset-password` with token + new password

**Protected routes:** Server-side `authMiddleware` verifies JWT on every admin endpoint. Client-side `ProtectedRoute` component redirects to `/login` if no token.

---

## Frontend Routes

| Path | Page | Auth Required |
|---|---|---|
| `/` | HomePage | No |
| `/blogs` | BlogListPage | No |
| `/blogs/:slug` | SingleBlogPage | No |
| `/category/:slug` | CategoryPage | No |
| `/tag/:slug` | TagPage | No |
| `/login` | LoginPage | No |
| `/register` | RegisterPage | No |
| `/forgot-password` | ForgotPasswordPage | No |
| `/reset-password` | ResetPasswordPage | No |
| `/verify-email` | VerifyEmailPage | No |
| `/admin` | DashboardPage | Yes |
| `/admin/blogs` | BlogListAdmin | Yes |
| `/admin/blogs/create` | CreateBlogPage | Yes |
| `/admin/blogs/edit/:id` | EditBlogPage | Yes |
| `/admin/categories` | CategoryAdminPage | Yes |
| `/admin/tags` | TagAdminPage | Yes |

---

## Database Schemas

### User

| Field | Type | Notes |
|---|---|---|
| `name` | String | required |
| `email` | String | required, unique, lowercase |
| `password` | String | required, min 8, bcrypt-hashed |
| `isVerified` | Boolean | default false |
| `verifyToken` | String | hashed, null after verification |
| `verifyTokenExpires` | Date | 24h expiry |
| `resetToken` | String | hashed, null after use |
| `resetTokenExpires` | Date | 15 min expiry |
| timestamps | Date | createdAt, updatedAt |

### Blog

| Field | Type | Notes |
|---|---|---|
| `title` | String | required, max 200 |
| `slug` | String | unique, auto-generated from title |
| `excerpt` | String | max 300 |
| `content` | String | required, sanitized HTML |
| `coverImage` | String | upload path |
| `author` | ObjectId → User | ref |
| `category` | ObjectId → Category | ref, required |
| `tags` | [ObjectId → Tag] | array of refs |
| `status` | String enum | `draft` / `published` |
| `views` | Number | incremented on read |
| `readingTime` | Number | auto-computed in minutes |
| `publishedAt` | Date | set on first publish |

### Category

| Field | Type | Notes |
|---|---|---|
| `name` | String | required, unique |
| `slug` | String | unique, auto-generated |
| `description` | String | max 500 |

### Tag

| Field | Type | Notes |
|---|---|---|
| `name` | String | required, unique, lowercase |
| `slug` | String | unique, auto-generated |

---

## Known Limitations

- **Local file storage:** Uploads are stored in `server/uploads/`. These are lost on redeployment. For production, use a cloud storage service (Cloudinary, S3).
- **Single admin:** The system is designed for a single admin user. Multi-user support would require role-based access control.
- **No refresh tokens:** JWT tokens cannot be revoked server-side. Token invalidation is handled client-side by removing from localStorage.
- **React-Quill + React 19:** React-Quill 2.0.0 has a peer dependency on React 18. Installed with `--legacy-peer-deps`. Works correctly but this flag is required for installation.

---
