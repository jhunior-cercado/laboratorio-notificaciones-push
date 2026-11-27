# Notificaciones en Android

Práctica de React Native con Expo SDK 58. La pantalla permite mostrar un aviso local y pedir un push al Worker compartido del curso.

## Respuesta de la práctica

Al pulsar **Mostrar aviso local**, la app redacta el texto y programa una notificación en el dispositivo. En Android usa el canal `laboratorio`.

Al pulsar **Pedir push al servidor**, la app obtiene el ExpoPushToken de esa instalación. Envía al Worker una petición `POST /send` cuyo único dato es el token.

```json
{ "token": "<ExpoPushToken de la instalación>" }
```

El Worker calcula la hora en la zona `America/Lima` y genera un código aleatorio a partir de un UUID. Con esos datos redacta el aviso y lo envía a Expo Push Service. Expo solicita la entrega a Firebase Cloud Messaging (FCM), que transporta el mensaje hasta Android. Así puede llegar aunque la app esté en segundo plano. El ticket que aparece en la pantalla confirma que Expo aceptó la solicitud. Para comprobar la entrega hay que abrir la bandeja del teléfono.

## Configuración de Android

- El identificador de Android es `pe.edu.pam.jhunior.pushlab`, definido en `app.json` bajo `expo.android.package`. En Firebase se registra la misma cadena, carácter por carácter.
- El proyecto personal de Expo ya está vinculado y su identificador está en `expo.extra.eas.projectId`. [Proyecto en Expo](https://expo.dev/accounts/jhunior-cercado/projects/aviso-laboratorio)
- En Firebase, registra la app Android y descarga su `google-services.json` junto a `app.json`. La compilación incorpora este archivo para que la app pueda registrarse con FCM. Verifica que uno de los valores `client[].client_info.android_client_info.package_name` coincida con el identificador anterior.
- En la configuración del proyecto Firebase, abre **Cuentas de servicio**. Guarda la clave privada fuera del repositorio y cárgala directamente en **Credentials → Android → FCM V1 service account key** del proyecto Expo. Esta credencial autoriza a Expo a enviar por FCM en nombre de tu proyecto. [Configuración de FCM V1 en Expo](https://docs.expo.dev/push-notifications/fcm-credentials/)

## Compilación y prueba

Con las credenciales configuradas, ejecuta desde esta carpeta en PowerShell:

```powershell
npx.cmd eas-cli@latest build --platform android --profile development
```

Instala el APK que entrega EAS en el Android físico. Luego inicia Metro y abre **Aviso de laboratorio** en el teléfono.

```powershell
npm.cmd start -- --clear
```

1. Pulsa **Mostrar aviso local**, concede el permiso y comprueba que aparece «Aviso local».
2. Pulsa **Pedir push al servidor**. Observa el estado mientras obtiene el token y espera el ticket de Expo.
3. Abre la bandeja y busca «Aviso desde el servidor». Comprueba que el cuerpo incluye la hora del servidor y el código.
4. Repite el envío y compara los dos códigos. Captura la pantalla con ambos botones y la notificación recibida para documentar la prueba. Evita incluir tokens o credenciales en la evidencia.
