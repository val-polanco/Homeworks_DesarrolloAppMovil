# UAO Connect

Aplicación móvil desarrollada con **Ionic + React + TypeScript** para facilitar el reporte y seguimiento de problemas dentro del campus de la Universidad Autónoma de Occidente.

UAO Connect permite que los usuarios reporten situaciones relacionadas con infraestructura y servicios, consulten los problemas existentes, interactúen con ellos y hagan seguimiento a su estado.

## Funcionalidades

### Autenticación

- Registro de usuarios.
- Inicio de sesión.
- Cierre de sesión.
- Gestión de sesión mediante Firebase Authentication.

### Inicio

- Resumen de reportes activos.
- Estadísticas de infraestructura, servicios y problemas resueltos.
- Visualización de reportes recientes.
- Acceso a todos los reportes.
- Acceso rápido al mapa del campus.

### Creación de reportes

Los usuarios pueden crear reportes indicando:

- Categoría del problema.
- Descripción.
- Ubicación.
- Posición GPS.
- Fotografía tomada desde el dispositivo.

La aplicación permite conservar temporalmente un borrador mientras se completa el reporte.

### Categorías

Entre las categorías disponibles se encuentran:

- Bebedero.
- Ascensor.
- Máquina expendedora.
- Baño.
- Iluminación.
- Aire acondicionado.
- Accesibilidad.
- Mobiliario.
- Otros problemas.

### Mapa del campus

Los reportes se representan sobre el mapa del campus.

Cada marcador permite consultar información del problema y su estado:

- Reportado.
- En revisión.
- Resuelto.

Los usuarios también pueden confirmar que un problema continúa existiendo.

El creador de un reporte puede marcarlo como resuelto.

### Comunidad

UAO Connect incluye un espacio de comunidad para facilitar la interacción entre los usuarios de la aplicación.

### Reportes guardados

Los usuarios pueden guardar reportes para consultarlos posteriormente.

Los favoritos se conservan localmente mediante Capacitor Preferences y están asociados al usuario.

### Preferencias

La aplicación permite personalizar la visualización de los reportes.

Actualmente se puede configurar:

- Mostrar u ocultar reportes resueltos.
- Mostrar primero los reportes más recientes o los más antiguos.

Las preferencias permanecen almacenadas en el dispositivo.

### Perfil

El perfil muestra:

- Información básica del usuario.
- Cantidad de reportes creados.
- Problemas confirmados.
- Reportes resueltos.
- Historial de reportes del usuario.
- Acceso a reportes guardados.
- Preferencias.
- Cierre de sesión.

## Tecnologías utilizadas

- Ionic
- React
- TypeScript
- Vite
- Capacitor
- Firebase Authentication
- Cloud Firestore
- Capacitor Camera
- Capacitor Geolocation
- Capacitor Haptics
- Capacitor Preferences
- Ionicons
- Android Studio

## Arquitectura principal

```text
src/
├── components/
├── context/
│   └── AuthContext.tsx
│
├── pages/
│   ├── Inicio.tsx
│   ├── Mapa.tsx
│   ├── Reportar.tsx
│   ├── Comunidad.tsx
│   ├── Perfil.tsx
│   ├── TodosReportes.tsx
│   ├── Guardados.tsx
│   ├── Preferencias.tsx
│   ├── Login.tsx
│   └── Registro.tsx
│
├── services/
│   ├── firebase.ts
│   ├── messages.ts
│   ├── reports.ts
│   └── userPreferences.ts
│
├── App.tsx
└── main.tsx
```

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
cd UAO-Connect
```

Instalar dependencias:

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

## Compilar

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

Abrir el proyecto nativo:

```bash
npx cap open android
```

Después se puede ejecutar desde Android Studio en un dispositivo físico o emulador.

## Persistencia

UAO Connect utiliza dos mecanismos principales:

**Firebase**

Se utiliza para información compartida entre usuarios, incluyendo autenticación, reportes y datos de comunidad.

**Capacitor Preferences**

Se utiliza para información local asociada a la experiencia del usuario, como:

- Reportes guardados.
- Preferencias de visualización.
- Borradores temporales.

## Flujo principal

```text
Registro / Login
        ↓
      Inicio
        ↓
 ┌──────┼──────────┐
 ↓      ↓          ↓
Mapa  Reportar  Comunidad
 ↓
Detalle del reporte
 ↓
Confirmar / Resolver
```

Desde Perfil también se puede acceder a:

```text
Perfil
├── Mis reportes
├── Reportes guardados
├── Preferencias
└── Cerrar sesión
```

## Estado del proyecto

La aplicación fue probada en un dispositivo Android físico.

Se verificaron:

- Autenticación.
- Persistencia de reportes.
- Cámara.
- Fotografías.
- Geolocalización.
- Mapa.
- Confirmación de problemas.
- Resolución de reportes.
- Reportes guardados.
- Preferencias.
- Persistencia al cerrar y volver a abrir la aplicación.

## Autor

**Valeria Polanco**

Ingeniería Multimedia  
Universidad Autónoma de Occidente