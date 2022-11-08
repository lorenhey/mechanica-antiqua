# Contribuir / Contributing

[Español](#español) · [English](#english)

---

## Español

### Qué se puede aportar

- **Nuevas máquinas**: crear un directorio en `machines/<id>/` con `metadata.yaml`, `model.py` y `reconstruction.svg`.
- **Correcciones físicas o cinemáticas**: mejoras en los cálculos de `mechanica/` o en los modelos existentes en `machines/`.
- **Fuentes y unidades**: correcciones de referencias bibliográficas, transcripciones o equivalencias en `mechanica/units.py`.

### Criterio obligatorio

Todo cambio que introduzca o modifique dimensiones, relaciones de transmisión o parámetros físicos debe indicar si el valor es `DOCUMENTADO`, `INFERIDO`, `SUPUESTO`, `RECONSTRUIDO` o `DESCONOCIDO`. Ver [docs/methodology.md](docs/methodology.md).

### Flujo de trabajo

1. Hacer fork del repositorio y crear una rama para el cambio.
2. Verificar que pasen las pruebas (`python -m pytest`).
3. Abrir un Pull Request detallando el cambio y citando las fuentes originales cuando corresponda.

---

## English

### What You Can Contribute

- **New machines**: create a directory under `machines/<id>/` containing `metadata.yaml`, `model.py`, and `reconstruction.svg`.
- **Physical or kinematic corrections**: improvements to calculations in `mechanica/` or to existing models in `machines/`.
- **Sources and units**: corrections to bibliographic references, transcriptions, or unit equivalences in `mechanica/units.py`.

### Mandatory Criterion

Any change that introduces or modifies dimensions, transmission ratios, or physical parameters must declare whether the value is `DOCUMENTED` (`DOCUMENTADO`), `INFERRED` (`INFERIDO`), `ASSUMED` (`SUPUESTO`), `RECONSTRUCTED` (`RECONSTRUIDO`), or `UNKNOWN` (`DESCONOCIDO`). See [docs/methodology.md](docs/methodology.md).

### Workflow

1. Fork the repository and create a branch for your change.
2. Verify that the test suite passes (`python -m pytest`).
3. Open a Pull Request detailing the change and citing the original sources where applicable.
