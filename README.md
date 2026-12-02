# mi-primer-repo
clases de kubernetes

## Imagen Docker

El Dockerfile utiliza dos etapas: `build` prepara los archivos y comprueba la
sintaxis del servidor, y `production` contiene los archivos necesarios para
ejecutarlo. El proyecto no requiere compilación ni dependencias de npm.

```powershell
docker build -t marcoayala/mi-primera-imagen .
docker run --rm -p 3000:3000 marcoayala/mi-primera-imagen
```

Abre `http://localhost:3000` para jugar. El endpoint `/healthz` permite
comprobar que el servidor responde.
