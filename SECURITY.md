# Política de Seguridad / Security Policy

[Español](#español) · [English](#english)

---

## Español

Mechanica Antiqua es un repositorio científico, histórico y educacional de simulaciones offline y generación de sitios estáticos. No maneja bases de datos de usuarios, pasarelas de pago ni servicios en la nube activos que expongan información personal.

### Versiones soportadas

Actualmente, solo la versión `1.x` recibe parches de seguridad si se descubre alguna vulnerabilidad en la cadena de dependencias (por ejemplo, en `Jinja2` o dependencias de `numpy`).

| Versión | Soportada |
| ------- | --------- |
| 1.0.x   | Sí        |

### Reportar una vulnerabilidad

Si encontrás algún riesgo de seguridad en la forma en que el generador web compila el HTML o en las dependencias instaladas:

1. Por favor, **no abras un issue público** inmediatamente.
2. Enviá un correo a la dirección provista en `pyproject.toml` (o contactá a los mantenedores de forma privada).
3. Evaluaremos el reporte y aplicaremos el parche correspondiente en la biblioteca, otorgando crédito por el hallazgo.

---

## English

Mechanica Antiqua is a scientific, historical, and educational repository for offline simulations and static site generation. It does not operate user databases, payment gateways, or active cloud services that expose personal data.

### Supported Versions

Currently, only the `1.x` release line receives security patches if a vulnerability is discovered in the dependency chain (for example, in `Jinja2` or `numpy` dependencies).

| Version | Supported |
| ------- | --------- |
| 1.0.x   | Yes       |

### Reporting a Vulnerability

If you discover a security risk in how the web generator compiles HTML or in the installed dependencies:

1. Please **do not open a public issue** immediately.
2. Send an email to the contact address listed in `pyproject.toml` (or contact the maintainers privately).
3. We will evaluate the report and apply the corresponding fix in the library, crediting the reporter.
