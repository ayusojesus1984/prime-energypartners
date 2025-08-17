# Prime Energy Partners — Starter (Next.js)

Dominio objetivo: **prime-energypartners.com**  
Correo corporativo: **jesus.ayuso@prime-energypartners.com**

## Paso 1 — Requisitos
- Node.js (Entorno de ejecución de JavaScript) ≥ 18
- npm (Node Package Manager)

## Paso 2 — Desarrollo local
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Paso 3 — Subir a GitHub (Plataforma de repositorios)
```bash
git init
git add .
git commit -m "Prime Energy Partners starter"
git branch -M main
# crea repo vacío en GitHub y sustituye la URL de abajo
git remote add origin https://github.com/TU_USUARIO/prime-energypartners.git
git push -u origin main
```

## Paso 4 — Despliegue en Vercel (Plataforma de *hosting* *serverless*)
1. En Vercel → New Project → Importar repo.
2. Build automático con Next.js (Framework de React).
3. Settings → Domains:
   - Añade `www.prime-energypartners.com` (principal, recomendado).
   - Añade `prime-energypartners.com` (apex) y crea redirección al www.

## Paso 5 — DNS (Domain Name System) en tu *registrar*
- CNAME (Canonical Name) para `www` → `cname.vercel-dns.com`
- A (Address) para `@` → `76.76.21.21`
- TXT (Text Record) de verificación si Vercel lo solicita.

## Paso 6 — HTTPS (HyperText Transfer Protocol Secure)
Vercel emite el certificado TLS (Transport Layer Security) automáticamente.

## Siguientes pasos
- Conectar PostgreSQL (Sistema de gestión de bases de datos relacional).
- Añadir Auth B2B (Business-to-Business), KYC/KYB (Know Your Customer/Know Your Business) y wizard de PPA (Power Purchase Agreement).
