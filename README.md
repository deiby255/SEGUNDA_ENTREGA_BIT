# segunda_entrega_BIT

Backend en Node.js + Express + MongoDB (Mongoose).

Entrega de tarea – BIT
Esta entrega es parte de unos ejercicios que se habían solicitado en el programa BIT, que estableció unos parámetros determinados para la elaboración del trabajo, por lo que, de acuerdo con lo solicitado, se elaboró una aplicación que cumplía con las condiciones que se establecieron como podría comprobarse en los pasos descritos en la guía de la actividad.

En este caso se hizo un desarrollo de forma que se pudiera comprobar el funcionamiento, directamente a partir de una herramienta de enviar y recibir datos llamada Thunder Client (integrada en Visual Studio Code).

El proyecto está listo para que se puedan llevar a cabo unas pruebas por ejemplo; anotar un usuario enviando su nombre, e-mail, password y rol.

Comprobar en la respuesta que la información se almacena correctamente.

Utilizando Thunder Client con la siguiente dirección:

bash
Copiar
Editar
POST http://localhost:4000/api/v1/usuarios


json
Copiar
Editar
{
  "nombre": "Deiby López",
  "correo": "dlopezc3@estudiante.ibero.edu.co",
  "contraseña": "123456",
  "rol": "usuario"
}

