# Residencia-Pay Monorepo

Sistema integral de gestión de alquileres, cobranzas y pagos con arquitectura orientada a dominio, monorepo gestionado por **PNPM Workspaces** y orquestado con **Turborepo**.

---

## 📁 Estructura del Proyecto

```
residencia-pay/
├── pnpm-workspace.yaml          # Definición de workspaces de PNPM
├── package.json                 # Scripts globales de Turborepo y herramientas raíz
├── turbo.json                   # Pipeline de construcción y cacheo con Turborepo
├── tsconfig.base.json           # Configuración base compartida de TypeScript
├── firebase.json                # Configuración de Firebase Hosting, Cloud Functions y Emuladores
│
├── apps/
│   ├── web/                     # Frontend React 18 + Vite + Tailwind CSS + TanStack Query
│   │   ├── src/
│   │   │   ├── features/
│   │   │   │   └── payments/    # Dominio de pagos (componentes, hooks con TanStack Query, API)
│   │   │   ├── lib/             # Clientes de Firebase y Axios
│   │   │   ├── App.tsx          # Dashboard interactivo con QueryClientProvider
│   │   │   └── main.tsx
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── api/                     # Backend Cloud Functions v2 + Express + Firebase Admin
│       ├── src/
│       │   ├── config/          # Inicialización de Firebase Admin & Firestore
│       │   ├── modules/
│       │   │   └── payments/    # Servicio transaccional ACID (`db.runTransaction`), controller y rutas
│       │   ├── middlewares/     # Manejador centralizado de errores
│       │   └── index.ts         # Endpoint HTTPS Cloud Function v2
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── types/                   # Modelos de Firestore, DTOs y tipos compartidos (@residencia-pay/types)
│   └── config/                  # Configuraciones compartidas de ESLint / TSConfig
│
└── _legacy_inmobiliaria/        # Respaldo seguro del proyecto anterior (inmobiliaria-platform)
```

---

## 🚀 Guía de Comandos Rápidos

### 1. Instalación de dependencias
```bash
pnpm install
```

### 2. Ejecutar en desarrollo (Frontend + Backend concurrentes)
```bash
pnpm dev
```

### 3. Compilación de todo el Monorepo
```bash
pnpm build
```

### 4. Ejecutar Emuladores Locales de Firebase (Firestore, Auth, Functions)
```bash
pnpm emulators
```

### 5. Añadir dependencias a un workspace específico
- **Solo al Frontend (`apps/web`):**
  ```bash
  pnpm --filter web add <nombre-paquete>
  ```
- **Solo al Backend (`apps/api`):**
  ```bash
  pnpm --filter api add <nombre-paquete>
  ```

---

## 💳 Flujo Transaccional de Pagos (ACID en Firestore)

El servicio `PaymentsService.processPayment` en `apps/api` ejecuta una transacción atómica con `db.runTransaction()`:

1. **Lectura y Validación**:
   - Comprueba la existencia de los documentos en la colección `charges`.
   - Valida que ningún abono supere el `balanceDue` pendiente.
   - Asegura que la suma de las asignaciones coincida exactamente con el `totalAmount`.
2. **Escritura Transaccional**:
   - Inserta el registro del pago en la colección `payments`.
   - Actualiza concurrentemente cada cargo:
     - Incrementa `amountPaid`.
     - Recalcula `balanceDue = amount - amountPaid`.
     - Actualiza el estado a `'PAID'` si `balanceDue <= 0`, o `'PARTIAL'` en caso contrario.
3. **Commit y Reactividad en Frontend**:
   - La mutación de TanStack Query (`useProcessPayment`) invalida automáticamente las consultas con keys `['tenants']`, `['charges']` y `['payments']` para refrescar los datos del dashboard en tiempo real.
