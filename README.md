# **🤖 Gemini Chat Architect**

Una aplicación de chat moderna construida con **Next.js 15**, enfocada en la modularidad, seguridad y persistencia local de datos.


## **🏗️ Arquitectura de Componentes**

Hemos seguido un patrón de **Separación de Responsabilidades (SoC)**, dividiendo la interfaz en componentes atómicos y especializados.


### **🧩 Componentes del Chat (/components/chat)**


<table>
  <tr>
   <td><strong>Componente</strong>
   </td>
   <td><strong>Responsabilidad</strong>
   </td>
   <td><strong>Características Técnicas</strong>
   </td>
  </tr>
  <tr>
   <td><strong>ChatSidebar</strong>
   </td>
   <td>Gestión del historial
   </td>
   <td>Filtra por usuario, permite crear nuevos hilos y borrar chats con confirmación vía <strong>Sonner</strong>.
   </td>
  </tr>
  <tr>
   <td><strong>MessageList</strong>
   </td>
   <td>Visualización de mensajes
   </td>
   <td>Maneja el auto-scroll automático y renderiza burbujas de chat diferenciadas por rol (User/AI).
   </td>
  </tr>
  <tr>
   <td><strong>ChatInput</strong>
   </td>
   <td>Entrada de datos
   </td>
   <td>Gestiona el estado local del input y previene envíos duplicados mediante estados de carga.
   </td>
  </tr>
  <tr>
   <td><strong>ChatHeader</strong>
   </td>
   <td>Identidad y Navegación
   </td>
   <td>Muestra la información de sesión del usuario de Google y accesos rápidos al perfil.
   </td>
  </tr>
</table>



### **🛠️ Core Tecnológico**



* **Autenticación:** NextAuth.js con Google Provider para asegurar que cada usuario tenga su propio espacio de datos.
* **Base de Datos (Browser-side):** IndexedDB a través de **Dexie.js**. Esto permite:
    * Persistencia de chats sin costo de servidor.
    * Carga instantánea (Offline-first).
    * Privacidad total (los datos no salen del navegador del usuario).
* **UI & Estilos:** Tailwind CSS para un diseño oscuro moderno y Sonner para un sistema de notificaciones no bloqueante.


---


## **📂 Estructura de Datos (IndexedDB)**

Para mantener la integridad, implementamos una relación **1:N** entre Chats y Mensajes:
```typescript
// Esquema de Dexie.js
db.version(1).stores({
  chats: '++id, userEmail, updatedAt', // Metadatos de la conversación
  messages: '++id, chatId'             // Mensajes vinculados por ID de chat
});
```

---


## **🚀 Flujo de Usuario**



1. **Gatekeeping:** El punto de entrada es /auth/signin. Ninguna ruta interna es accesible sin una sesión válida de Google.
2. **Dashboard/Perfil:** Una vez autenticado, el usuario puede gestionar su información antes de entrar al entorno de chat.
3. **Persistencia Automática:** Al enviar el primer mensaje, el sistema genera automáticamente un título para el chat y lo guarda en la base de datos local.


---


## **🛠️ Instalación y Desarrollo**



1. Clona el repositorio.
2. Instala las dependencias: 
```bash
npm install
```
3. Configura tus variables de entorno en .env.local:
    * GOOGLE_CLIENT_ID
    * GOOGLE_CLIENT_SECRET
    * NEXTAUTH_SECRET
    * GEMINI_API_KEY
4. Inicia el servidor de desarrollo:
```bash
npm run dev
```


---


### **Proyectos Futuros (Roadmap)**



* [ ] Renderizado de **Markdown** para bloques de código.
* [ ] Buscador de mensajes dentro del historial.
* [ ] Temas personalizados (Light/Dark mode) persistidos en la DB.


---
