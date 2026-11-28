# UAO Connect

**UAO Connect** es una aplicación móvil diseñada para facilitar el reporte, seguimiento y consulta de incidencias dentro de un campus universitario.

La aplicación permite que los usuarios registren situaciones relacionadas con infraestructura, espacios o servicios del campus utilizando información contextual como fotografías y ubicación, mientras otros miembros de la comunidad pueden consultar, confirmar y hacer seguimiento a los reportes.

El proyecto fue desarrollado con **Ionic, React, TypeScript, Capacitor y Firebase**, con ejecución y pruebas realizadas en un dispositivo Android físico.

---

## Problema

En un campus universitario pueden presentarse constantemente situaciones como daños en infraestructura, elementos fuera de servicio, problemas en espacios comunes o incidencias que necesitan ser comunicadas.

En muchos casos estos problemas se reportan mediante canales dispersos o sin información suficiente para identificar correctamente dónde ocurrieron.

UAO Connect propone centralizar estos reportes en una experiencia móvil donde cada incidencia puede incluir ubicación, fotografía, categoría, descripción y estado.

---

## Funcionalidades principales

### Autenticación

La aplicación cuenta con autenticación mediante Firebase.

Permite:

- Crear una cuenta.
- Iniciar sesión.
- Mantener rutas protegidas.
- Cerrar sesión.

---

### Creación de reportes

Los usuarios pueden registrar nuevas incidencias incluyendo:

- Categoría.
- Descripción.
- Ubicación.
- Fotografía tomada desde el dispositivo.
- Información asociada al usuario que realiza el reporte.

---

### Geolocalización

La aplicación utiliza la ubicación del dispositivo mediante Capacitor Geolocation para asociar coordenadas a los reportes creados.

---

### Cámara

Los usuarios pueden utilizar la cámara del teléfono directamente desde la aplicación para adjuntar evidencia visual.

---

### Mapa del campus

UAO Connect permite visualizar los reportes dentro de un mapa del campus.

Desde esta sección es posible consultar información relacionada con cada incidencia y su estado.

---

### Seguimiento de reportes

Los reportes pueden cambiar de estado durante su ciclo de vida.

La aplicación permite:

- Consultar reportes activos.
- Confirmar reportes realizados por otros usuarios.
- Marcar reportes como resueltos.
- Visualizar información detallada de cada incidencia.

---

### Comunidad

La aplicación incorpora una sección orientada a la interacción entre los miembros de la comunidad.

Esto permite consultar actividad y participar alrededor de las incidencias registradas.

---

### Reportes guardados

Los usuarios pueden guardar reportes de interés para consultarlos posteriormente.

Los identificadores de los reportes guardados se almacenan localmente mediante **Capacitor Preferences**.

---

### Preferencias

Cada usuario puede configurar opciones relacionadas con la visualización de los reportes, como:

- Mostrar u ocultar reportes resueltos.
- Ordenar los reportes por fecha.

Estas configuraciones se mantienen localmente en el dispositivo.

---

### Perfil

El perfil del usuario permite consultar información relacionada con su actividad dentro de la aplicación y acceder a funciones como:

- Historial de reportes.
- Reportes guardados.
- Preferencias.
- Cierre de sesión.

---

### Haptics

La aplicación utiliza respuestas hápticas del dispositivo para mejorar la retroalimentación durante determinadas acciones.

---

## Tecnologías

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

---

## Arquitectura general

El proyecto se organiza principalmente en:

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

### Pages

Contiene las diferentes vistas de la aplicación.

Entre ellas:

```text
Login
Registro
Inicio
Mapa
Reportar
Comunidad
Perfil
Todos los reportes
Reportes guardados
Preferencias
```

### Services

Contiene la lógica relacionada con servicios externos y persistencia de información.

Incluye operaciones relacionadas con:

```text
Firebase
Firestore
Reportes
Preferencias del usuario
```

### Context

Gestiona información compartida entre diferentes partes de la aplicación, especialmente el estado de autenticación.

---

## Persistencia

UAO Connect utiliza dos estrategias de persistencia.

### Firebase

Firebase Authentication gestiona los usuarios.

Cloud Firestore almacena información relacionada con los reportes y la actividad compartida de la aplicación.

### Capacitor Preferences

Se utiliza para almacenar preferencias locales del usuario y reportes guardados.

---

## Capacidades nativas

A través de Capacitor, la aplicación utiliza funcionalidades propias del dispositivo móvil:

```text
Camera
Geolocation
Haptics
Preferences
```

Esto permite que la aplicación web construida con React pueda interactuar con características nativas de Android.

---

## Ejecución del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/val-polanco/UAO-Conect.git
```

Entrar al proyecto:

```bash
cd UAO-Conect
```

Instalar dependencias:

```bash
npm install
```

Ejecutar en desarrollo:

```bash
npm run dev
```

---

## Compilar

```bash
npm run build
```

---

## Android

Sincronizar el proyecto con Capacitor:

```bash
npx cap sync android
```

Abrir Android Studio:

```bash
npx cap open android
```

Desde Android Studio se puede ejecutar la aplicación utilizando un emulador o un dispositivo Android físico.

---

## Pruebas

La aplicación fue probada en un dispositivo Android físico verificando funcionalidades como:

- Autenticación.
- Creación de reportes.
- Captura de fotografías.
- Obtención de ubicación.
- Persistencia de información.
- Navegación.
- Confirmación y resolución de reportes.
- Reportes guardados.
- Preferencias.
- Respuesta háptica.

---

## Próximas mejoras

Algunas posibles extensiones del proyecto incluyen:

- Notificaciones Push.
- Sistema avanzado de comentarios.
- Panel administrativo.
- Filtros avanzados.
- Analítica de incidencias.
- Integración con servicios institucionales.
- Visualización geográfica más avanzada.

---

## Autor

**Valeria Polanco**

Ingeniería Multimedia  
Universidad Autónoma de Occidente
