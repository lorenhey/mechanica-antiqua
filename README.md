# Mechanica Antiqua

[![CI](https://github.com/lorenhey/mechanica-antiqua/actions/workflows/ci.yml/badge.svg)](https://github.com/lorenhey/mechanica-antiqua/actions)

[Español](#español) · [English](#english)

---

## Español

Modelos analíticos en Python para el cálculo cinemático, hidráulico, estático y termodinámico de 42 máquinas históricas tomadas de tratados técnicos.

Cada máquina separa los datos documentados en las fuentes originales de los parámetros inferidos o adoptados para cerrar el cálculo, e incluye conversión de unidades pre-métricas con intervalos de tolerancia en unidades del Sistema Internacional.

### Estructura

- `mechanica/`: módulos de cálculo (`kinematics.py`, `hydraulics.py`, `statics.py`, `thermodynamics.py`, `geometry.py`, `units.py`, `materials.py`, `kinematic_catalog.py`).
- `machines/`: 42 directorios individuales con metadatos (`metadata.yaml`), diagramas vectoriales (`reconstruction.svg`) y scripts de cálculo (`model.py` en 39 casos).
- `web/`: generador estático local (`web/generator.py`) basado en Jinja2.
- `docs/`: criterios de documentación, niveles de clasificación y unidades históricas (`methodology.md`, `reconstruction_levels.md`, `historical_units.md`).
- `tests/`: pruebas unitarias con `pytest`.

### Requisitos

- Python 3.9 o superior.
- Dependencias declaradas en `pyproject.toml`: `numpy`, `scipy`, `matplotlib`, `jinja2`, `pyyaml`.

### Instalación

```bash
git clone https://github.com/lorenhey/mechanica-antiqua.git
cd mechanica-antiqua
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -e .[dev]
```

### Uso

Ejecutar la suite de pruebas:

```bash
python -m pytest
```

Ejecutar el cálculo de una máquina individual:

```bash
python machines/ramelli_book_wheel/model.py
```

Generar las fichas HTML localmente en `site/`:

```bash
python web/generator.py
```

### Documentación

- [docs/methodology.md](docs/methodology.md)
- [docs/reconstruction_levels.md](docs/reconstruction_levels.md)
- [docs/historical_units.md](docs/historical_units.md)

### Licencia

Dominio público bajo [CC0 1.0 Universal](LICENSE).

---

## English

Analytical Python models for kinematic, hydraulic, static, and thermodynamic analysis of 42 historical machines drawn from technical treatises.

Each machine separates data documented in the original sources from parameters inferred or assumed to close the calculation, and includes conversion of pre-metric units with tolerance intervals in International System (SI) units.

### Structure

- `mechanica/`: calculation modules (`kinematics.py`, `hydraulics.py`, `statics.py`, `thermodynamics.py`, `geometry.py`, `units.py`, `materials.py`, `kinematic_catalog.py`).
- `machines/`: 42 individual directories with metadata (`metadata.yaml`), vector diagrams (`reconstruction.svg`), and calculation scripts (`model.py` in 39 cases).
- `web/`: local static site generator (`web/generator.py`) built with Jinja2.
- `docs/`: documentation criteria, classification levels, and historical units (`methodology.md`, `reconstruction_levels.md`, `historical_units.md`).
- `tests/`: unit tests using `pytest`.

### Requirements

- Python 3.9 or higher.
- Dependencies declared in `pyproject.toml`: `numpy`, `scipy`, `matplotlib`, `jinja2`, `pyyaml`.

### Installation

```bash
git clone https://github.com/lorenhey/mechanica-antiqua.git
cd mechanica-antiqua
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -e .[dev]
```

### Usage

Run the test suite:

```bash
python -m pytest
```

Run the calculation for an individual machine:

```bash
python machines/ramelli_book_wheel/model.py
```

Generate the HTML sheets locally in `site/`:

```bash
python web/generator.py
```

### Documentation

- [docs/methodology.md](docs/methodology.md)
- [docs/reconstruction_levels.md](docs/reconstruction_levels.md)
- [docs/historical_units.md](docs/historical_units.md)

### License

Public domain under [CC0 1.0 Universal](LICENSE).
