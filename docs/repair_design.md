# Plan de Reparación: `@rubenvillar/design-system-astro`

## 1. Problema Raíz
El proyecto consumidor (`portafolio-web`) falla en el pipeline de CI (GitHub Actions) con múltiples errores `TS2307`. El compilador TypeScript no puede resolver los módulos de componentes Astro distribuidos en esta librería.

**Ejemplo de error:**
```text
error TS2307: Cannot find module './components/seo/SEO.astro' or its corresponding type declarations.
```

## 2. Diagnóstico Requerido
La librería parece no estar exportando correctamente los tipos ni definiendo las rutas de sus componentes Astro para que el sistema de tipos de TypeScript los reconozca al ser instalados vía `node_modules` (o `pnpm link`).

## 3. Acciones Prioritarias (Checklist)

### A. Auditoría de Empaquetado
- [ ] Verificar `package.json`: ¿Están correctamente definidos los campos `exports` y `types`?
- [ ] Verificar `dist/` (o carpeta de salida): ¿Los archivos `.astro` y sus correspondientes declaraciones de tipo (`.d.ts`) están presentes en la estructura distribuida?

### B. Configuración de TypeScript
- [ ] Revisar `tsconfig.json` de la librería: Asegurar que `declaration: true` esté activo y que la compilación incluya los archivos necesarios.
- [ ] Asegurar que el sistema de tipos de Astro (`astro/tsconfigs/strict` o similar) esté aplicado correctamente en el build de la librería.

### C. Resolución de Módulos
- [ ] Si la librería usa `path aliases` (ej: `@/components/...`), verificar que estos se resuelvan correctamente al compilar para `dist`. Es probable que necesites convertir los alias a rutas relativas en los archivos de declaración generados (`.d.ts`).

## 4. Estrategia de Verificación
1. **Build Local**: Ejecutar `pnpm build` (o el script de build de la librería).
2. **Link Local**: Usar `pnpm link` desde el proyecto consumidor (`portafolio-web`) para forzar el uso de la versión local de la librería.
3. **Validación**: Ejecutar `npx astro check` y `tsc` en el proyecto consumidor para verificar que los errores `TS2307` hayan desaparecido.

## 5. Referencias
- Los componentes afectados incluyen: `SEO`, `Container`, `Grid`, `Separator`, `Button`, `Navbar`, `Footer`, `Card`, etc.
- El proyecto consumidor depende de esta estructura para su funcionamiento (`@rubenvillar/design-system-astro`).
