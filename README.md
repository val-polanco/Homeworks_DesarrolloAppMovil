# CampusWatch

Aplicación móvil desarrollada para el **Parcial 3** 

CampusWatch permite registrar y consultar puntos del campus que necesitan atención, integrando ubicación del dispositivo, acelerómetro, información meteorológica y persistencia en Supabase.

## Funcionalidades

- Registro e inicio de sesión con Supabase.
- Visualización de reportes en un mapa con Leaflet.
- Obtención de la ubicación actual del dispositivo.
- Centrado automático del mapa en la ubicación obtenida.
- Marcador temporal de la posición actual.
- Consulta de temperatura y humedad mediante Open-Meteo.
- Consulta de elevación mediante Open-Meteo.
- Creación de reportes en tres pasos:
  1. Captura de ubicación.
  2. Captura del acelerómetro durante 3 segundos.
  3. Selección de categoría y descripción.
- Categorías disponibles:
  - Obstáculo
  - Infraestructura
  - Otro
- Guardado de reportes en Supabase.
- Visualización de los reportes guardados como marcadores en el mapa.
- Consulta de categoría, descripción, fecha, temperatura, humedad y elevación desde cada marcador.
- Persistencia de reportes al cerrar y volver a abrir la aplicación.
- Manejo de errores de ubicación, clima y almacenamiento.
- Interfaz gráfica personalizada.

## Tecnologías utilizadas

- Ionic
- React
- TypeScript
- Capacitor
- Supabase
- Leaflet
- React Leaflet
- OpenStreetMap
- Open-Meteo API
- Capacitor Geolocation
- Capacitor Motion

## Estructura principal

```text
src/
├── pages/
│   ├── Login.tsx
│   ├── Registro.tsx
│   ├── mapa.tsx
│   ├── mapa.css
│   ├── reportar.tsx
│   ├── reportar.css
│   └── Auth.css
│
├── services/
│   └── supabase.ts
│
├── App.tsx
└── main.tsx
```

## Instalación

Clonar el repositorio y cambiar a la rama del parcial:

```bash
git clone https://github.com/val-polanco/Homeworks.git
cd Homeworks
git checkout 09-Parcial-3-CampusWatch
```

Instalar dependencias:

```bash
npm install
```

## Variables de entorno

El proyecto utiliza Supabase.

Crear un archivo `.env.local` en la raíz del proyecto con:

```env
VITE_SUPABASE_URL=TU_URL_DE_SUPABASE
VITE_SUPABASE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICABLE_DE_SUPABASE
```

El archivo `.env.local` no debe subirse al repositorio.

## Ejecutar en navegador

```bash
npm run dev
```

## Compilar el proyecto

```bash
npm run build
```

## Ejecutar en Android

Compilar primero la aplicación:

```bash
npm run build
```

Sincronizar Capacitor:

```bash
npx cap sync android
```

Abrir Android Studio:

```bash
npx cap open android
```

Desde Android Studio se puede ejecutar la aplicación en un dispositivo Android físico.

## Flujo de uso

1. Crear una cuenta o iniciar sesión.
2. Entrar al mapa.
3. Pulsar **Ubicarme**.
4. La aplicación obtiene:
   - Latitud.
   - Longitud.
   - Temperatura.
   - Humedad.
   - Elevación.
5. Pulsar **Nuevo reporte**.
6. Capturar el movimiento del dispositivo durante 3 segundos.
7. Seleccionar una categoría.
8. Escribir una descripción.
9. Guardar el reporte.
10. El reporte aparecerá como un nuevo marcador en el mapa.

## Base de datos

Los reportes se almacenan en la tabla `reportes` de Supabase con información
