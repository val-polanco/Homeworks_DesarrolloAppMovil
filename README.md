# Challenge 07 — Sensors

Aplicación móvil desarrollada con **Ionic + React + TypeScript + Capacitor** para probar diferentes sensores y APIs nativas disponibles en dispositivos Android.

El proyecto fue realizado para el **Challenge 07 — Sensors** de la asignatura **Desarrollo de Software para Plataformas Móviles**.

## Objetivo

Crear una aplicación Ionic con una pantalla principal que permita acceder a diferentes sensores y funcionalidades nativas del dispositivo, implementando una página independiente para cada una.

## Funcionalidades

### Geolocation

Permite obtener la ubicación actual del dispositivo.

Muestra:

- Latitud.
- Longitud.
- Precisión GPS.

### Camera

Permite abrir la cámara del dispositivo, tomar una fotografía y mostrarla dentro de la aplicación.

### Motion

Utiliza el acelerómetro del teléfono.

Permite visualizar en tiempo real los valores:

- X
- Y
- Z

Los valores cambian al mover físicamente el dispositivo.

### Device

Obtiene información del dispositivo, como:

- Modelo.
- Fabricante.
- Plataforma.
- Sistema operativo.
- Versión del sistema operativo.
- Nivel de batería.

### Haptics

Permite probar diferentes tipos de respuesta háptica:

- Impacto suave.
- Impacto medio.
- Impacto fuerte.
- Vibración.

### Filesystem

Permite trabajar con archivos locales del dispositivo.

Incluye:

- Crear un archivo.
- Leer su contenido.
- Eliminar el archivo.

### Local Notifications

Permite solicitar permisos y generar una notificación local directamente desde el dispositivo.

### Push Notifications

Permite:

- Solicitar permisos para recibir notificaciones Push.
- Registrar el dispositivo.
- Obtener el token de Firebase Cloud Messaging.
- Escuchar notificaciones Push recibidas.

La configuración utiliza Firebase Cloud Messaging mediante `google-services.json`.

## Tecnologías utilizadas

- Ionic
- React
- TypeScript
- Vite
- Capacitor
- Android Studio
- Firebase Cloud Messaging

## Plugins Capacitor

```text
@capacitor/geolocation
@capacitor/camera
@capacitor/motion
@capacitor/device
@capacitor/haptics
@capacitor/filesystem
@capacitor/local-notifications
@capacitor/push-notifications
```

## Estructura principal

```text
src/
├── pages/
│   ├── Home.tsx
│   ├── GeolocationPage.tsx
│   ├── CameraPage.tsx
│   ├── MotionPage.tsx
│   ├── DevicePage.tsx
│   ├── HapticsPage.tsx
│   ├── FilesystemPage.tsx
│   ├── LocalNotificationsPage.tsx
│   ├── PushNotificationsPage.tsx
│   └── Sensors.css
│
├── App.tsx
└── main.tsx
```

## Instalación

Instalar las dependencias:

```bash
npm install
```

## Ejecutar en navegador

```bash
npm run dev
```

Algunas funcionalidades como cámara, acelerómetro, vibración y Push Notifications deben probarse en un dispositivo móvil real.

## Compilar

```bash
npm run build
```

## Ejecutar en Android

Sincronizar Capacitor:

```bash
npx cap sync android
```

Abrir Android Studio:

```bash
npx cap open android
```

Después ejecutar la aplicación en un dispositivo Android físico.

## Firebase Cloud Messaging

Para Push Notifications se utiliza una aplicación Android registrada en Firebase con el package:

```text
com.valpolanco.challenge07sensors
```

El archivo:

```text
google-services.json
```

debe ubicarse en:

```text
android/app/google-services.json
```

## Pruebas realizadas

La aplicación fue probada en un dispositivo Android físico.

Se verificó correctamente:

- Geolocalización.
- Cámara.
- Acelerómetro.
- Información del dispositivo.
- Vibración y respuesta háptica.
- Creación, lectura y eliminación de archivos.
- Notificaciones locales.
- Registro de Push Notifications.
- Obtención del token FCM.

## Autor

**Valeria Polanco**

Ingeniería Multimedia  
Universidad Autónoma de Occidente