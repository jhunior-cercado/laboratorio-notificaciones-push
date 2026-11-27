# Notificaciones Push con React Native y Expo

## Descripción

En esta práctica se desarrolló una aplicación móvil con React Native y Expo SDK 58 que permite generar notificaciones locales y recibir notificaciones remotas mediante el servidor Cloudflare Worker proporcionado por el docente.

La aplicación cuenta con dos botones:

- **Mostrar aviso local:** genera una notificación directamente en el dispositivo.
- **Pedir push al servidor:** solicita una notificación remota que contiene la hora del servidor y un código aleatorio.

## Tecnologías utilizadas

- React Native
- TypeScript
- Expo SDK 58
- Expo Notifications
- Cloudflare Workers
- Firebase Cloud Messaging (FCM)

## Configuración

Se creó un proyecto en Firebase y se registró la aplicación Android con el identificador `pe.edu.pam.jhunior.pushlab`.

Se agregó el archivo `google-services.json` en la raíz del proyecto y se configuró la credencial FCM V1 mediante EAS CLI.

## Ejecución del proyecto

Instalar las dependencias:

```bash
npm install
```

Generar la compilación de desarrollo con las credenciales configuradas:

```bash
eas build --platform android --profile development
```

Después de instalar el APK en el dispositivo Android, iniciar el servidor de desarrollo:

```bash
npx expo start --dev-client --clear
```

## Respuesta de la práctica

**¿Qué datos se enviaron al Worker y dónde se generaron la hora y el código?**

La aplicación envía únicamente el ExpoPushToken mediante una petición POST al Worker de Cloudflare.

La hora de Lima y el código aleatorio se generan en el servidor, no en el dispositivo. El Worker envía el mensaje a Expo Push Service, que utiliza Firebase Cloud Messaging para entregar la notificación al teléfono.

El ticket que aparece en la aplicación indica que Expo aceptó la solicitud, pero para confirmar la entrega se debe revisar la bandeja de notificaciones.

## Pruebas realizadas

Las pruebas se realizaron en un Samsung Galaxy S26 Ultra el 27 de noviembre de 2026.

| Prueba | Resultado |
|---|---|
| Notificación local | Correcto |
| Notificación remota | Correcto |
| Recepción del ticket de Expo | Correcto |
| Generación de códigos diferentes | Correcto |

Se realizaron dos solicitudes remotas y se obtuvieron los siguientes resultados:

| Hora del servidor | Código |
|---|---|
| 9:26:25 a. m. | `1E7B350C` |
| 9:28:16 a. m. | `68632769` |

## Evidencias

### Pantalla principal y ticket de Expo

<img src="evidencias/01-pantalla-principal.jpg" width="300">

### Notificaciones recibidas

<img src="evidencias/02-notificaciones-recibidas.jpg" width="300">

## Autor

Jhunior Aldahir Cercado Acuña

Programación de Aplicaciones Móviles - UNTRM
