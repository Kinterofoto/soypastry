# Guía de Deployment - Lisergia

Esta guía te ayudará a desplegar tu propia instancia de Lisergia con tu propio CMS de Sanity.

## 📋 Prerrequisitos

- Node.js >= 18
- Cuenta en [Sanity.io](https://www.sanity.io/) (gratis)
- Cuenta en [Vercel](https://vercel.com/) (gratis)
- Git configurado

---

## 🎯 Parte 1: Configurar Sanity CMS

### 1.1 Crear tu Proyecto de Sanity

```bash
# Navegar a la carpeta del backend
cd apps/backend

# Autenticarse en Sanity (abrirá el navegador)
npx sanity login

# Crear un nuevo proyecto
npx sanity init --project-id=new
```

Durante el proceso te preguntará:
- **Project name**: Dale un nombre a tu proyecto
- **Dataset**: Usa `production`
- **Create project?**: Responde `Y` (yes)

Al finalizar, obtendrás un **Project ID** único (ejemplo: `abc12345`).

### 1.2 Configurar Variables de Entorno

Copia el archivo de ejemplo:

```bash
# Desde la raíz del proyecto
cp .env.example .env
```

Edita `.env` y actualiza:

```bash
SANITY_PROJECT=tu-project-id-aqui
SANITY_DATABASE=production
SANITY_API=2023-05-03
GOOGLE_ANALYTICS=tu-google-analytics-id  # Opcional
```

### 1.3 Desplegar el Schema a Sanity

```bash
cd apps/backend

# Iniciar Sanity Studio localmente (para verificar)
npm run development
# Abre http://localhost:3000

# Desplegar el Studio a Sanity Cloud
npm run deploy

# Desplegar el schema de GraphQL (opcional)
npm run deploy-graphql
```

Tu CMS estará disponible en: `https://tu-proyecto.sanity.studio`

### 1.4 Crear Contenido Inicial

1. Abre tu Sanity Studio (local o en la nube)
2. Crea al menos una entrada en **Settings** (configuración global)
3. Crea una **página** de inicio
4. Configura el **Menu** y **Footer**

---

## 🚀 Parte 2: Desplegar el Frontend en Vercel

### 2.1 Opción A: Deployment desde GitHub (Recomendado)

1. **Pushea tu código a GitHub**
   ```bash
   git add .
   git commit -m "Configurar mi instancia de Sanity"
   git push origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com/new](https://vercel.com/new)
   - Importa tu repositorio de GitHub
   - Selecciona el repositorio

3. **Configurar el proyecto**
   - **Framework Preset**: Other
   - **Root Directory**: `apps/frontend`
   - **Build Command**: `npm run build` (o déjalo en blanco, Vercel lo detectará)
   - **Output Directory**: `.`

4. **Configurar Variables de Entorno**

   En Vercel dashboard → Settings → Environment Variables, agrega:

   ```
   SANITY_PROJECT = tu-project-id
   SANITY_DATABASE = production
   SANITY_API = 2023-05-03
   GOOGLE_ANALYTICS = tu-tracking-id
   ```

5. **Deploy**
   - Click en "Deploy"
   - Espera a que termine el build (2-3 minutos)

### 2.2 Opción B: Deployment desde CLI

```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Desde la raíz del proyecto
vercel

# Seguir el wizard:
# - Set up and deploy? → Yes
# - Which scope? → Selecciona tu cuenta
# - Link to existing project? → No
# - Project name? → Dale un nombre
# - In which directory is your code? → ./apps/frontend

# Configurar variables de entorno
vercel env add SANITY_PROJECT
vercel env add SANITY_DATABASE
vercel env add SANITY_API
vercel env add GOOGLE_ANALYTICS

# Deploy a producción
vercel --prod
```

---

## ✅ Verificación

### Verificar que Sanity funciona:

```bash
# Descargar contenido desde Sanity
cd apps/frontend
npm run content
```

Deberías ver un archivo `content.json` generado con tu contenido.

### Verificar que el sitio funciona localmente:

```bash
# Desde la raíz del proyecto
npm run dev
```

Abre `http://localhost:3000` - deberías ver tu sitio con el contenido de Sanity.

---

## 🔄 Workflow de Desarrollo

### Desarrollo Local

```bash
# Terminal 1: Backend (Sanity Studio)
cd apps/backend
npm run development

# Terminal 2: Frontend (Express + Assets)
cd apps/frontend
npm run dev
```

### Actualizar Contenido

1. Edita contenido en Sanity Studio (local o cloud)
2. En desarrollo, ejecuta `npm run content` para descargar
3. En producción, Vercel descarga automáticamente durante el build

### Deployment de Cambios

```bash
# Hacer cambios en el código
git add .
git commit -m "Descripción de cambios"
git push origin main

# Vercel desplegará automáticamente
```

---

## 🐛 Troubleshooting

### Error: "Client is not configured"

**Problema**: Las variables de entorno de Sanity no están configuradas.

**Solución**:
```bash
# Verifica que .env existe y tiene SANITY_PROJECT
cat .env

# Si no existe, créalo desde el ejemplo
cp .env.example .env
```

### Error: "Insufficient permissions"

**Problema**: No tienes permisos en el proyecto de Sanity.

**Solución**:
```bash
# Re-autenticarse
npx sanity logout
npx sanity login

# Verificar que estás usando tu proyecto
cd apps/backend
npm run development
```

### Vercel Build Falla

**Problema**: Variables de entorno no configuradas en Vercel.

**Solución**:
1. Ve a Vercel Dashboard → Tu Proyecto → Settings → Environment Variables
2. Agrega todas las variables de `SANITY_*`
3. Re-deploy: Deployments → ⋯ → Redeploy

### Content.json vacío

**Problema**: No hay contenido en Sanity o las credenciales son incorrectas.

**Solución**:
1. Verifica que puedes acceder a tu Sanity Studio
2. Crea al menos una página o configuración
3. Vuelve a ejecutar `npm run content`

---

## 📚 Recursos Adicionales

- [Documentación de Sanity](https://www.sanity.io/docs)
- [Documentación de Vercel](https://vercel.com/docs)
- [Lisergia README](./README.md)

---

## 🔐 Seguridad

**IMPORTANTE**: Nunca commitees el archivo `.env` a Git. Está incluido en `.gitignore` por defecto.

Variables sensibles:
- `SANITY_PROJECT` - No es secreto, pero es específico de tu proyecto
- `KLAVIYO_API_KEY` - **Secreto**, nunca compartir
- `GOOGLE_ANALYTICS` - Público, no sensible

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la sección de Troubleshooting arriba
2. Verifica los logs de Vercel
3. Revisa que tu Sanity Studio funcione correctamente
4. Consulta la [documentación original de Lisergia](https://github.com/bizarro/lisergia)
