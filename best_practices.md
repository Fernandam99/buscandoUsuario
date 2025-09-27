# 📘 Project Best Practices

## 1. Project Purpose
Aplicación React + Vite para un “Buscador interactivo de usuarios” con autenticación básica, una ruta protegida (/usuarios) y una API mock servida con json-server. Permite filtrar usuarios por varios campos y mostrar detalles en un modal, con notificaciones y animaciones ligeras.

## 2. Project Structure
- Raíz del proyecto
  - `index.html`: punto de entrada HTML para Vite.
  - `package.json`: scripts, dependencias, configuración ESM.
  - `vite.config.js`: configuración de Vite con plugin de React.
  - `db.json`: fuente de datos para json-server (endpoint /usuarios).
  - `.eslintrc.json` y `eslint.config.js`: reglas y configuración de ESLint (evitar duplicidad, ver recomendaciones abajo).
  - `.prettierrc`: reglas de formateo (sin punto y coma, comillas simples, trailing comma es5).
  - `postcss.config.js`: activa Tailwind v4 (plugin `@tailwindcss/postcss`).
- `public/`: recursos estáticos servidos tal cual (favicon, etc.).
- `src/`
  - `main.jsx`: bootstrapping de la app, BrowserRouter, rutas (login, usuarios), AuthProvider y ToastContainer.
  - `App.jsx`: vista principal protegida; obtiene usuarios, filtra, muestra tarjetas y modal.
  - `pages/Login.jsx`: pantalla de login (formulario controlado) que usa el contexto de auth.
  - `components/`
    - `PrivateRoute.jsx`: higher-order wrapper para proteger rutas.
    - `SearchInput.jsx`: input controlado con debounce (useEffect + setTimeout) que delega la búsqueda.
    - `UserCard.jsx`: tarjeta de usuario con animaciones (framer-motion).
  - `context/AuthContext.jsx`: contexto para login/logout y navegación.
  - `index.css`: Tailwind v4 activado mediante `@import 'tailwindcss'`.
  - `App.css`: estilos adicionales del template Vite.

Roles clave:
- Enrutamiento: `src/main.jsx` con `react-router-dom` v7.
- Autenticación: `src/context/AuthContext.jsx` y `components/PrivateRoute.jsx`.
- UI y estado de búsqueda: `src/App.jsx`, `components/SearchInput.jsx`, `components/UserCard.jsx`.
- Datos: `db.json` servido con json-server (http://localhost:3001).

## 3. Test Strategy
Actualmente no hay framework de tests configurado. Recomendación:
- Frameworks:
  - Unit e integración: Vitest + @testing-library/react e @testing-library/user-event.
  - Mock de red: MSW (Mock Service Worker) para simular `json-server` en tests.
- Organización:
  - Colocar tests junto a cada archivo `*.test.jsx` o en `src/__tests__/` manteniendo mirrors de la estructura.
- Filosofía:
  - Unit tests para componentes puros y hooks (renderizado, props, lógica de filtrado, debounce, estado de carga).
  - Integration tests para flujos de usuario: login, guardado de sesión, acceso a /usuarios, búsqueda y despliegue de resultados.
  - Cobertura base: >80% en módulos críticos (auth, búsqueda, routing).
- Mocking:
  - Evitar mocks manuales de `axios`; preferir MSW para endpoints (`GET /usuarios`).
  - Para contexto de auth, exponer helpers de test (p. ej., `renderWithAuth`).

## 4. Code Style
- Reglas del proyecto:
  - Prettier: sin punto y coma, comillas simples, trailing comma es5.
  - ESLint: configuraciones recomendadas de React y hooks; `no-unused-vars` con excepción para constantes mayúsculas.
- Idioma y nombres:
  - El código está en español (variables/props como `usuarios`, `buscando`, `usuarioSeleccionado`). Mantener consistencia.
  - Archivos de componentes en PascalCase (`UserCard.jsx`, `SearchInput.jsx`).
  - Variables y funciones en lowerCamelCase; constantes globales en MACRO_CASE si aplica.
- Patrones de React:
  - Componentes funcionales con hooks.
  - Efectos con limpieza (limpiar timeouts/subscripciones).
  - Evitar lógica pesada dentro de render; extraer a hooks o helpers.
- Asincronía y datos:
  - Usar `async/await` con `try/catch/finally` y estados de carga/errores.
  - Cancelar solicitudes o ignorar resultados obsoletos si el componente se desmonta (AbortController o guardas).
- Errores y notificaciones:
  - Notificar errores de red con `react-toastify` y logs mínimos a consola.
  - Importar explícitamente `toast` donde se use; centralizar notificaciones en un util si es frecuente.
- Accesibilidad y UI:
  - Establecer `ReactModal.setAppElement('#root')` para accesibilidad.
  - Asegurar focus management al abrir/cerrar modales.

## 5. Common Patterns
- Contexto de autenticación: `AuthContext` con `useAuth()` y `PrivateRoute` para guardas de ruta.
- Búsqueda con debounce: `SearchInput` dispara `onSearch` tras 500ms; `App` simula latencia (`setTimeout`) y muestra spinners.
- Presentación:
  - Tailwind CSS v4 para estilos utilitarios.
  - MUI para indicadores (`CircularProgress`).
  - Animaciones con `framer-motion`.
  - Modales con `react-modal`.
- Enrutamiento: `react-router-dom` v7 con `<Routes>` y `<Navigate>`.

Recomendaciones de arquitectura:
- Crear una capa de servicios HTTP:
  - `src/services/api.js` (instancia de axios con baseURL y manejo de errores/interceptores).
  - `src/services/users.js` (funciones como `fetchUsers`).
- Configuración por entorno:
  - Usar `import.meta.env.VITE_API_URL` en vez de hardcodear URLs.
- Gestión de estados de carga/errores centralizada en hooks reutilizables (p. ej., `useUsers`).

## 6. Do's and Don'ts
- ✅ Do's
  - Usar variables de entorno para la API: `VITE_API_URL` y consumirla vía `import.meta.env`.
  - Manejar estados `loading`/`error` en todas las solicitudes; mostrar feedback consistente (spinners, toasts).
  - Importar siempre `toast` cuando se use (y mantener un único `<ToastContainer />` en la raíz).
  - Añadir `ReactModal.setAppElement('#root')` en la inicialización.
  - Extraer llamadas a red en servicios dedicados; mantener componentes declarativos.
  - Limpiar `setTimeout`/`setInterval` y abortar fetches cuando corresponda.
  - Mantener consistencia en idioma (ES) y convenciones de nombres.
  - Elegir una única configuración de ESLint (preferible `eslint.config.js` con flat config) y eliminar duplicados.
  - Añadir pruebas con Vitest + RTL y usar MSW para API mock.

- ❌ Don'ts
  - No hardcodear credenciales ni secretos en código (actualmente `admin/password` es solo demo; migrar a un flujo real o mock configurable).
  - No hardcodear URLs (evitar `http://localhost:3001`).
  - No invocar `toast` sin importarlo en el módulo actual.
  - No bloquear la UI con delays artificiales largos; si se simula latencia, mantenerla corta y claramente indicada.
  - No duplicar configuraciones (tener tanto `.eslintrc.json` como `eslint.config.js` puede generar confusión).
  - No manipular el DOM directamente; usar React y Tailwind.

## 7. Tools & Dependencies
- Principales librerías
  - React 19 + React DOM: UI.
  - React Router DOM 7: enrutamiento y navegación.
  - Axios: cliente HTTP.
  - React Modal: modales accesibles.
  - React Toastify: notificaciones.
  - Framer Motion: animaciones.
  - MUI Material: componentes de UI puntuales (spinners).
  - Tailwind CSS v4: utilidades de estilo.
  - Vite: bundler y dev server.
  - json-server: API mock basada en `db.json`.
- Desarrollo
  - ESLint + plugins (react, hooks, refresh) y Prettier para estilo consistente.

- Setup
  - Instalar dependencias: `npm install`.
  - API mock: `npm run api` (sirve `db.json` en `http://localhost:3001`).
  - Desarrollo: `npm run dev` (Vite en `http://localhost:5173`).
  - Lint: `npm run lint`.
  - Build: `npm run build`; Preview: `npm run preview`.
  - Variables de entorno: crear `.env` (o `.env.local`) con `VITE_API_URL=http://localhost:3001`.

## 8. Other Notes
- React 19 y RRD v7: seguir las APIs actuales (useNavigate, Routes, Navigate) y evitar patrones obsoletos.
- Con Tailwind v4, no es necesario un tailwind.config.js si no hay personalizaciones avanzadas; mantener `@tailwindcss/postcss` en `postcss.config.js`.
- Conocidos a mejorar para alinearse con estas prácticas:
  - Importar `toast` en `App.jsx` si se usa `toast.info(...)`.
  - Establecer `loading` en `true` antes de `obtenerUsuarios()` y usarlo para el spinner inicial.
  - Mover `API_URL` a `import.meta.env.VITE_API_URL`.
  - Añadir `ReactModal.setAppElement('#root')` en la inicialización (por ejemplo en `main.jsx`).
  - Consolidar ESLint a una única configuración (flat `eslint.config.js`) y eliminar `.eslintrc.json` o viceversa.
- Al generar nuevo código, preferir:
  - Componentes funcionales con hooks, nombres en español, y estilos con Tailwind.
  - Extraer lógica a hooks/servicios, mantener JSX limpio y declarativo.
  - Manejar errores y notificaciones de manera consistente; no introducir dependencias globales innecesarias.
