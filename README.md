<<<<<<< HEAD
# SkinCareTrack 🌟

Aplicación web completa para registrar y trackear hábitos de cuidado de la piel.

## 🚀 Inicio Rápido

### Backend (Puerto 4000)

Abre una terminal PowerShell en el directorio raíz del proyecto y ejecuta:

```powershell
cd backend
node server.js
```

O usa el script proporcionado:

```powershell
.\start-backend.ps1
```

El backend estará disponible en: **http://localhost:4000**

### Frontend (Puerto 5173)

Abre **otra terminal PowerShell** en el directorio raíz del proyecto y ejecuta:

```powershell
cd frontend
npm run dev
```

O usa el script proporcionado:

```powershell
.\start-frontend.ps1
```

El frontend estará disponible en: **http://localhost:5173**

## 📁 Estructura del Proyecto

```
skincaretrack/
├── backend/          # Servidor Express + SQLite
│   ├── routes/       # Rutas de la API
│   ├── middleware/   # Middleware de autenticación
│   └── server.js     # Servidor principal
├── frontend/         # Aplicación React + Vite
│   ├── src/
│   │   ├── pages/    # Páginas de la aplicación
│   │   ├── components/ # Componentes reutilizables
│   │   └── hooks/    # Hooks personalizados
│   └── package.json
├── start-backend.ps1  # Script para iniciar backend
└── start-frontend.ps1 # Script para iniciar frontend
```

## 🔧 Requisitos

- Node.js (v16 o superior)
- npm

## 📝 Endpoints del Backend

- `POST /api/register` - Registro de usuarios
- `POST /api/login` - Inicio de sesión
- `GET /api/entries` - Obtener entradas (requiere autenticación)
- `POST /api/entries` - Crear entrada (requiere autenticación)
- `PUT /api/entries/:id` - Actualizar entrada (requiere autenticación)
- `DELETE /api/entries/:id` - Eliminar entrada (requiere autenticación)

## 💡 Notas

- El frontend actualmente usa **LocalStorage** para persistencia
- El backend usa **SQLite** como base de datos
- Para conectar el frontend al backend, necesitarás actualizar los hooks para hacer llamadas a la API

## 🐛 Solución de Problemas

### El backend no inicia

1. Verifica que estés en el directorio `backend`
2. Verifica que las dependencias estén instaladas: `npm install`
3. Verifica que el puerto 4000 no esté en uso

### El frontend no inicia

1. Verifica que estés en el directorio `frontend`
2. Verifica que las dependencias estén instaladas: `npm install --legacy-peer-deps`
3. Verifica que el puerto 5173 no esté en uso

=======
# SkinCareTrack
Sistema de seguimiento de hábitos de skincare
>>>>>>> 88e39ec275583a8133ff512283e788665fef88f9

