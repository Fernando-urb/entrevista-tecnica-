# Prueba Técnica: Poke Store 🎮

¡Bienvenido a la prueba técnica de **Veloxia**! El objetivo es completar una pequeña tienda de Pokémon utilizando React y Tailwind CSS.

## Requisitos Previos

- Tener instalado Node.js y `pnpm` (o `npm`).
- Familiaridad con React (`useState`, `useEffect`) y Tailwind CSS.

## Modalidad

- **Duración:** 30 minutos en vivo por Meet con pantalla compartida.
- **Sin IA:** La idea es ver cómo leés código existente, cómo razonás y cómo resolvés problemas reales (podés consultar documentación oficial si lo necesitás).

---

## Instrucciones

La aplicación ya tiene una estructura base, pero le faltan funcionalidades clave y mejoras visuales divididas por niveles:

### 🟢 Nivel 1: Mostrar Información
- El precio de cada Pokémon debe mostrarse al lado de su nombre o dentro de la tarjeta.
- Actualmente el precio ya viene en la data, pero se muestra como `$--`.

### 🟡 Nivel 2: Estado de Carga
- La API tiene un retraso simulado.
- Debés mostrar un indicador de carga mientras se obtienen los datos (`isLoading === true`).

### 🟠 Nivel 3: El Carrito
- Debemos mostrar la cantidad de elementos actuales en el carrito dentro del botón flotante inferior (ej: `🛒 Carrito: 1 / 3`).

### 🔴 Extra: Validación
- No se deberían poder agregar más de **3 elementos** al carrito.
- Si el usuario intenta agregar un 4.º elemento, debe mostrarse una alerta o deshabilitarse el botón.

---

## 🎨 Desafíos de Tailwind CSS

Además de la lógica en React, evaluaremos tu manejo de estilos utilitarios y clases dinámicas:

1. **Estado de Carga Atractivo (UI Nivel 2):**
   - En lugar de un texto plano, diseñá el estado de carga usando utilidades de Tailwind (por ejemplo: animación con `animate-pulse` o `animate-spin`, centrado, tipografía atenuada o un skeleton loader).

2. **Botón Deshabilitado Dinámico (UI Validación):**
   - Cuando el carrito alcance el límite de 3 elementos (o el botón quede deshabilitado), aplicá clases condicionales con Tailwind para reflejar visualmente que está bloqueado (ej: `bg-gray-200`, `text-gray-400`, `cursor-not-allowed`, removiendo los efectos de hover).

3. **Feedback Visual en la Card (UI Interacción):**
   - Si un Pokémon ya fue agregado al carrito, destacá visualmente su tarjeta con Tailwind (ej: resaltar con un borde de color `border-emerald-500`, un sutil `ring-2`, o una pequeña etiqueta/badge que indique *"En el carrito"*).

---

## Cómo ejecutar

1. Instalar dependencias: `pnpm install`
2. Correr en modo desarrollo: `pnpm dev`
3. Probar build: `pnpm build`

3. Probar build: `pnpm build`