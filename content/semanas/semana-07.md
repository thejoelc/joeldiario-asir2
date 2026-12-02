---
semana: 7
titulo: "Mi parte: la red en Packet Tracer"
fecha: 2026-11-02
estado: publicado
resumen: "VLAN por departamento, servidores internos aislados, DMZ para la web y OpenVPN, y acceso por VPN + SSH para el teletrabajo."
etiquetas: [ethazi, vlan, dmz, vpn]
---

Esta semana empezamos a subir las evidencias de cada parte del reto en la asignatura que le tocaba. Cada uno subió lo suyo y entre todos revisamos que no faltara nada.

Yo me encargué del Packet Tracer. Separé la red en VLAN por departamentos (administración, sistemas, comercial e invitados), puse todos los servidores internos juntos en su propia VLAN (DNS/DHCP, Samba, MySQL, NAS, Nagios y GLPI) y dejé otra VLAN solo para gestionar los switches.

Los servidores que tienen que verse desde fuera, la web con Nginx y el OpenVPN, los metí en una DMZ aparte, para que si alguien entra por ahí no llegue directamente a la red interna. Para el teletrabajo, la idea es que el empleado se conecte primero a la VPN y desde ahí pueda entrar por SSH a los servidores. Si no está conectado a la VPN, solo puede ver la web.

Separarlo así tiene varias ventajas: cada departamento solo ve lo que necesita, los invitados no pueden acceder a nada interno y, si hay algún problema en una parte de la red, es más fácil localizarlo. Además, como este esquema es la base del siguiente reto, cuando toque montar las máquinas de verdad ya sabremos dónde va cada cosa.
