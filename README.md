# EMPRENDI_POPAYAN
Proyecto de gestionar base de datos de emprendedores. Proyecto SENA ADSO

## Iniciar la aplicación

Instala las dependencias con `npm install` si aún no están instaladas y ejecuta:

```powershell
npm run dev
```

Abre la dirección que muestra Vite, normalmente `http://localhost:5173/`. El comando inicia también el servidor local de autenticación en `http://127.0.0.1:8000`. Se requiere Python 3 instalado y disponible como `python`; si el ejecutable tiene otro nombre, configura la variable `PYTHON`.

## Navegación

La interfaz React inicia en `/`. React Router muestra las páginas de inicio, perfil, tecnologías, recursos, contacto, configuración, accesibilidad, términos y ayuda/PQR. El acceso y el registro están en `/login` y `/registro`; cualquier otra dirección muestra el mensaje de página no encontrada. El registro, inicio y cierre de sesión usan la API local de Python.
