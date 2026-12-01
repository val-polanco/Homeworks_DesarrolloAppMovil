# UAO Connect

UAO Connect es una aplicación móvil para reportar, consultar y dar seguimiento a incidencias dentro del campus universitario. El proyecto parte de un prototipo visual creado con Lovable y se implementa como una aplicación móvil con Ionic, React, TypeScript, Capacitor y Firebase.

## Autora

**Valeria Polanco Muñoz**  
Ingeniería Multimedia - Universidad Autónoma de Occidente  
Código: 2221271

## Prototipo

El prototipo visual del proyecto fue desarrollado con Lovable.

**Lovable:**  
https://lovable.dev/projects/6bf4faf5-9d75-4801-857a-e658ae8f3644

El código asociado al prototipo también se conserva en la rama:

```text
backup-proyecto-anterior
```

del repositorio independiente de UAO Connect.

## Aplicación final

La aplicación final fue desarrollada con Ionic + React y probada en un dispositivo Android físico.

### Funcionalidades principales

- Registro de usuarios.
- Inicio y cierre de sesión.
- Rutas protegidas.
- Creación de reportes.
- Categoría y descripción de incidencias.
- Captura de fotografías desde el dispositivo.
- Obtención de ubicación mediante GPS.
- Visualización de reportes en Inicio.
- Listado completo de reportes.
- Visualización de reportes en el mapa del campus.
- Confirmación de reportes.
- Resolución de reportes.
- Sección Comunidad.
- Perfil del usuario.
- Historial de reportes.
- Reportes guardados.
- Preferencias persistentes por usuario.
- Retroalimentación háptica.

## Tecnologías utilizadas

- Ionic
- React
- TypeScript
- Vite
- Capacitor
- Firebase Authentication
- Cloud Firestore
- Android Studio
- Ionicons

## APIs y servicios utilizados

### Firebase

- **Firebase Authentication:** registro, login y manejo de sesión.
- **Cloud Firestore:** almacenamiento y actualización de reportes.

### Capacitor

- **Camera:** captura de evidencia fotográfica.
- **Geolocation:** ubicación del dispositivo.
- **Haptics:** retroalimentación física.
- **Preferences:** persistencia local de favoritos y preferencias.

No se requiere un backend REST propio; Firebase funciona como backend administrado de la aplicación.

## Arquitectura

La aplicación separa las responsabilidades principales en:

```text
src/
├── components/
├── context/
├── pages/
├── services/
├── theme/
├── App.tsx
└── main.tsx
```

- **Pages:** pantallas principales de la aplicación.
- **Components:** componentes reutilizables.
- **Context:** estado compartido, principalmente autenticación.
- **Services:** acceso a Firebase, reportes y preferencias.

## Persistencia

UAO Connect utiliza dos tipos de persistencia:

### Remota

Firebase Authentication y Cloud Firestore almacenan la información compartida y asociada a los usuarios.

### Local

Capacitor Preferences conserva reportes guardados y preferencias de visualización del usuario.

## Instalación

```bash
npm install
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Compilar:

```bash
npm run build
```

Sincronizar Android:

```bash
npx cap sync android
```

Abrir Android Studio:

```bash
npx cap open android
```

## Pruebas

La versión final fue probada en un dispositivo Android físico. Se verificaron autenticación, creación y persistencia de reportes, cámara, geolocalización, navegación, mapa, confirmación y resolución de reportes, favoritos, preferencias y respuesta háptica.

## Documento final

El documento final del proyecto se encuentra anexado en el repositorio:

```text
UAO_Connect_Documento_Final.pdf
```

## Repositorios

**Repositorio independiente:**  
https://github.com/val-polanco/UAO-Conect

**Repositorio académico:**  
https://github.com/val-polanco/Homeworks_DesarrolloAppMovil

Rama académica del proyecto:

```text
10-Proyecto-Final-UAO-Connect
```
