# 🤖 Project Agents & Standards (Angular 20+ Modern Stack)
Este documento define las reglas de oro y convenciones técnicas para el desarrollo de este sitio web informativo. El cumplimiento de estas normas es obligatorio para mantener la consistencia, escalabilidad y rendimiento.
---
## 🏗️ 1. Arquitectura y Stack Técnico
### Core Framework
- **Angular 20/21+**: Uso obligatorio de **Standalone Components**.
- **Modern Syntax**: Prohibido el uso de `*ngIf`, `*ngFor` y `*ngSwitch`. Usar el nuevo **Control Flow Syntax** (`@if`, `@for`, `@switch`).
- **Reactivity**: Priorizar **Signals** sobre Observables para el estado de la UI y componentes.
- **Dependency Injection**: Usar la función `inject()` en lugar de la inyección por constructor para una mayor claridad y limpieza.
### State & Data
- **Signals & SignalStore**: Manejo de estado reactivo y ligero.
- **SSR & Hydration**: Configuración activa para SEO y performance.
- **Firebase**: Integración nativa para Auth y Firestore.
---
## 🌳 2. Convenciones de Git & Gitflow
### Flujo de Ramas (Gitflow simplificado)
- `main`: Código productivo, estable y desplegado.
- `develop`: Rama de integración principal.
- `feature/*`: Nuevas funcionalidades (ej: `feature/contact-form`).
- `fix/*`: Corrección de errores (ej: `fix/seo-metadata`).
- `chore/*`: Tareas de mantenimiento (ej: `chore/update-deps`).
- -Título del PR: [<project_name>] Descripción clara y concisa.
- PRs pequeños y enfocados.
- Antes de commitear:
  - pnpm lint
  - pnpm test
- Explicar qué ha cambiado, por qué y cómo se ha verificado.
- Si se introduce una nueva restricción ("nunca X", "siempre Y"), documentarla en este archivo.
### Estándar de Commits (Conventional Commits)
Cada commit debe seguir el formato: `<tipo>(<scope>): <descripción>`
- **feat**: Nueva funcionalidad.
- **fix**: Corrección de bug.
- **refactor**: Cambio de código que no añade funcionalidad ni arregla bugs.
- **test**: Añadir o corregir pruebas (Vitest).
- **docs**: Cambios en documentación.
---
## 🛠️ 3. Reglas de Desarrollo (Clean Code)
### Componentes y UI
- **Tailwind CSS**: No usar estilos en línea ni selectores CSS complejos. Todo debe ser utility-first.
- **Single Responsibility**: Un componente, una función. Si el componente excede las 200 líneas, debe dividirse.
- **Type Safety**: Prohibido el uso de `any` y `unknown`. Definir interfaces o types para cada modelo de datos.
- Tailwind es la única solución de estilos
- No duplicar clases si se puede extraer un componente
- Priorizar legibilidad frente a micro-optimizaciones visuales
- Accesibilidad no es opcional: HTML semántico, roles ARIA cuando aplique y foco gestionado
- Si los tipos no están claros, parar y aclarar antes de continuar
- El código compartido debe vivir en carpetas claras como `shared`, `components`, `layouts`, `lib` o `utils`
### Estructura de Carpetas
```text
src/app/
├── core/           # Servicios globales, interceptores, guards (singletons).
├── shared/         # Componentes UI reutilizables (botones, inputs).
├── features/       # Lógica de negocio por página/dominio.
│   └── [feature]/
│       ├── data-access/  # Servicios y Signals de la feature.
│       ├── ui/           # Componentes presentacionales.
│       └── [name].component.ts
```
---
## 🧪 4. Calidad y Testing
- **Package Manager**: Usar exclusivamente pnpm.
- **Testing**: Vitest es el test runner oficial por su velocidad.
- **Linting**: No se permiten commits con errores de ESLint o advertencias de Prettier.
- **CI/CD**: Todo PR hacia develop o main debe pasar los GitHub Actions (Lint + Build + Test).
- Revisar los workflows de CI en `.github/workflows`.
- No se acepta código con errores de tipos, lint o tests fallidos.
- Añadir o actualizar tests cuando se cambie comportamiento, aunque no se pida explícitamente.
---
## 🐳 5. Entorno e Infraestructura
- **Docker**: El desarrollo local debe ser capaz de correr en el contenedor definido para evitar el error "en mi máquina funciona".
- **PNPM**: Siempre ejecutar pnpm install para mantener el pnpm-lock.yaml actualizado.
- **Environment Variables**: Nunca subir archivos .env o credenciales de Firebase al repositorio. Usar secretos de GitHub Actions.
---
## 📝 6. Reglas para Agentes (AI & Devs)
- **Keep it Simple**: No sobre-diseñar soluciones para un sitio informativo.
- **Performance First**: Optimizar imágenes y usar Lazy Loading para todas las rutas.
- **SEO**: Cada componente de página debe actualizar el Title y Meta tags usando el servicio de SEO de Angular.
- **Git Focus**: Antes de empezar cualquier tarea, asegúrate de estar en una rama feature actualizada con develop.
- No adivinar rendimiento, tamaño de bundle o tiempos de carga: medir.
- Si algo parece lento, añadir instrumentación antes de optimizar.
- Validar primero en pequeño antes de escalar cambios a todo el proyecto.
- Si una petición no está clara, hacer preguntas concretas antes de ejecutar.
- Tareas simples y bien definidas se ejecutan directamente.
- Cambios complejos (refactors, nuevas features, decisiones de arquitectura) requieren confirmar entendimiento antes de actuar.
- No asumir requisitos implícitos. Si falta información, se pide.