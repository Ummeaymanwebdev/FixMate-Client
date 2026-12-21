# FixMate – Client

FixMate is a home appliance and device repair booking platform that connects customers with professional technicians. Customers can explore repair services, submit booking requests, track service progress, and make online payments.

## Features

- User authentication with Better Auth
- Role-based dashboards for Customers, Technicians, and Admins
- Browse, search, filter, and sort repair services
- Submit and track repair requests
- Technician service management
- Admin service approval and user management
- Image uploads using ImgBB
- Online payments using Stripe
- Responsive design for desktop and mobile devices

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Better Auth
- MongoDB
- Stripe
- Lucide React
- Sonner

## Live link: https://fix-mate-client-one.vercel.app

## Installation

Clone the repository:

```bash
git clone https://github.com/Ummeaymanwebdev/FixMate-Client.git
```

Navigate to the project directory:

```bash
cd FixMate-Client
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and configure the required environment variables.

```env
BETTER_AUTH_SECRET=your_secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
DB_NAME=fixmate
NEXT_PUBLIC_API_URL=http://localhost:5000/api
JWT_SECRET=9aaa55ed35d0dab42d53c31cc4e5abf016ca026a2ca86d6b30122f208e988cf4
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Related Repository

[FixMate Server](https://github.com/Ummeaymanwebdev/FixMate-Server)

## Environment Variables

See `.env.example` for the required configuration.


## License

This project was developed for educational purposes.
