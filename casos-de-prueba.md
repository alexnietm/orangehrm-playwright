# Casos de prueba

**Autor:** Mauro Alexander Nieto

Estado: **Pendiente**, **Pasa** o **Falla**. Se rellena con la ejecución real contra la demo de OrangeHRM.

| ID | Prioridad | Caso | Pasos | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Alta | Entrar con datos válidos | Escribir usuario y clave correctos y pulsar Login | Se abre el panel principal | Pendiente |
| TC-02 | Alta | Clave incorrecta | Escribir una clave errónea y pulsar Login | Mensaje «Invalid credentials», sin entrar | Pendiente |
| TC-03 | Media | Cerrar sesión | Entrar, abrir el menú de usuario y pulsar Logout | Vuelve a la pantalla de acceso | Pendiente |
| TC-04 | Alta | Dar de alta un empleado | Rellenar nombre, apellido y número, y guardar | Mensaje de éxito y el empleado aparece en la lista | Pendiente |
| TC-05 | Media | Buscar por número | Crear un empleado y buscar su número | Solo aparece ese empleado | Pendiente |
| TC-06 | Alta | Eliminar un empleado | Crear un empleado, buscarlo, eliminarlo y confirmar | Mensaje de éxito y ya no aparece al buscarlo | Pendiente |
| TC-07 | Media | Entrar con los campos vacíos | Pulsar Login sin escribir nada | Dos avisos «Required», sin entrar | Pendiente |
| TC-08 | Alta | Página interna sin sesión | Abrir la lista de empleados sin haber entrado | Se pide iniciar sesión | Pendiente |
| TC-09 | Media | Alta sin apellido | Rellenar solo el nombre y guardar | Aviso «Required» y no se guarda | Pendiente |
| TC-10 | Media | Buscar un número que no existe | Buscar «NOEXISTE99» | Mensaje «No Records Found» y ninguna fila | Pendiente |

TC-01 a TC-06 son los mismos casos del proyecto de Cypress. TC-07 a TC-10 son nuevos.
