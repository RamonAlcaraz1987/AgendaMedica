# AgendaMedica

Sistema web de gestión de turnos médicos y pacientes, con historia clínica por atención. Desarrollado con Node.js, Express y MySQL.

## Capturas

<table>
  <tr>
    <td><img src="capturas/login.png" alt="Login" width="100%"><br><sub>Inicio de sesión</sub></td>
    <td><img src="capturas/agenda.png" alt="Agenda del día" width="100%"><br><sub>Agenda del día</sub></td>
  </tr>
  <tr>
    <td><img src="capturas/turnos.png" alt="Turnos" width="100%"><br><sub>Gestión de turnos</sub></td>
    <td><img src="capturas/historial.png" alt="Historial" width="100%"><br><sub>Historial del paciente</sub></td>
  </tr>
</table>

## Funcionalidades

- Inicio de sesión con sesiones de usuario y contraseñas cifradas con bcrypt.
- Agenda de médicos y gestión de turnos (del día, pasados y futuros).
- Alta y administración de pacientes y médicos.
- Historia clínica: alergias, antecedentes, hábitos, medicamentos, diagnósticos y evoluciones.
- Historial completo del paciente y última atención.

## Tecnologías

- **Backend:** Node.js, Express, express-session, bcrypt
- **Vistas:** Pug, CSS
- **Base de datos:** MySQL (mysql2)
- **Configuración:** variables de entorno con dotenv

## Instalación

1. Cloná el repositorio y entrá a la carpeta del proyecto:
   ```bash
   git clone https://github.com/RamonAlcaraz1987/AgendaMedica.git
   cd "AgendaMedica/Turnos Medicos"
   ```
2. Instalá las dependencias:
   ```bash
   npm install
   ```
3. Creá tu archivo de configuración a partir del ejemplo y completá tus valores:
   ```bash
   copy .env.example .env
   ```
4. Creá la base de datos `am` e importá la estructura y los datos de ejemplo:
   ```bash
   mysql -u root < database/schema.sql
   mysql -u root am < database/seed.sql
   ```
5. Iniciá el servidor:
   ```bash
   node index.js
   ```
6. Abrí http://localhost:3000

## Usuario de prueba

- Usuario: `demo`
- Contraseña: `demo1234`

Todos los datos de ejemplo son ficticios.

## Estructura

```
Turnos Medicos/
├── config/        conexión a la base de datos
├── controllers/   lógica de cada módulo
├── entidades/     modelos
├── routes/        rutas de la aplicación
├── views/         vistas Pug
├── public/        estilos e imágenes
└── database/      schema.sql y seed.sql
```

## Autor

Ramon Alcaraz — [LinkedIn](https://linkedin.com/in/ramon-alcaraz-arg) · [GitHub](https://github.com/RamonAlcaraz1987)

## Ejecutar con Docker Compose (entorno de demostración)

La aplicación y MySQL pueden iniciarse en contenedores, sin instalar Node.js ni MySQL en el equipo. Se utilizan exclusivamente datos ficticios incluidos en el repositorio.

Requisitos: **Docker Desktop** o Docker Engine con el complemento **Docker Compose v2**.

```bash
cd "Turnos Medicos"
cp .env.docker.example .env.docker
```

Editá `.env.docker` y reemplazá las tres claves de ejemplo por valores largos y únicos. Este archivo está excluido de Git; **no publiques contraseñas reales**.

```bash
docker compose --env-file .env.docker up --build -d --wait
```

Abrí http://localhost:3000/login para acceder a la demo. Podés usar el usuario de prueba `demo` y la contraseña `demo1234` (solo para el entorno local ficticio).

Ver los logs y detener los servicios:

```bash
docker compose --env-file .env.docker logs -f
docker compose --env-file .env.docker down
```

Para **borrar la base de datos ficticia local y volver a inicializarla**:

```bash
docker compose --env-file .env.docker down --volumes
```

**Atención:** `down --volumes` elimina permanentemente los datos del volumen MySQL. Los scripts `database/schema.sql` y `database/seed.sql` se ejecutan únicamente cuando el volumen se crea por primera vez.

### Calidad y automatización

Ejecutá `npm test` desde `Turnos Medicos` para probar los controladores sin depender de MySQL. En GitHub Actions se ejecutan esos tests y, por separado, se construyen los contenedores, se inicia MySQL con datos de demostración y se comprueba que la página de login responda.

Esta configuración es de **desarrollo/demostración**, no una implementación lista para producción. Todavía no automatiza el despliegue (CD).
