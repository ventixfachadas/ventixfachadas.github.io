# Ventix Fachadas — web

Web de [ventixfachadas.com](https://ventixfachadas.com): Next.js 16 (App Router), React 19 y Tailwind 4.
El formulario de presupuesto envía un correo con [Resend](https://resend.com) (`src/app/actions/send-quote.ts`).

## Dónde está publicada

- **Servidor:** CapRover de C2 (`cp`, panel en captain.cp.c2developers.com), app **`ventix-web`**, puerto 3000.
- **Dominio:** `ventixfachadas.com` y `www` (el www redirige al principal). HTTPS con Let's Encrypt, renovación automática.
- **DNS:** en Hostinger. Registro `A @ → 141.94.75.221`; `www` es un CNAME al principal. Los MX y el SPF son del correo de Google: no tocarlos.

## Variables de entorno

Van en la app de CapRover, nunca en el repositorio (ver `.env.example`):

- `RESEND_API_KEY`: clave de Resend.
- `CONTACT_TO_EMAIL`: a quién llegan las solicitudes.
- `CONTACT_FROM_EMAIL`: remitente. Mientras el dominio no esté verificado en Resend, `Ventix <onboarding@resend.dev>`.

`NEXT_PUBLIC_SITE_URL` se fija al compilar en el `Dockerfile` (por defecto `https://ventixfachadas.com`).

## Publicar una versión nueva

```bash
tar --exclude=./node_modules --exclude=./.next --exclude=./.git --exclude='./.env*' -cf /tmp/ventix-deploy.tar .
caprover deploy -n agedi-server -a ventix-web -t /tmp/ventix-deploy.tar
```

CapRover compila la imagen con el `Dockerfile` (`captain-definition` apunta a él).

## Desarrollo local

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
