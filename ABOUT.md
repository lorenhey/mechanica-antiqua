# Acerca del proyecto / About the Project

[Español](#español) · [English](#english)

---

## Español

**Mechanica Antiqua** reúne modelos analíticos en Python para evaluar mecanismos, sistemas hidráulicos, estructuras y máquinas térmicas documentadas en tratados técnicos históricos.

### Criterio de datos

Para evitar mezclar información de las fuentes originales con supuestos de cálculo, los parámetros se clasifican en cinco categorías:

| Categoría | Definición |
| :--- | :--- |
| **DOCUMENTADO** | Dato explícito en el texto o acotado en la lámina fuente. |
| **INFERIDO** | Valor deducido a partir de proporciones del dibujo o restricciones físicas. |
| **SUPUESTO** | Parámetro adoptado para cerrar el balance físico (p. ej., coeficiente de rozamiento). |
| **RECONSTRUIDO** | Geometría ajustada para permitir el movimiento efectivo del mecanismo. |
| **DESCONOCIDO** | Dato ausente en las fuentes que no puede fijarse con sustento suficiente. |

### Unidades históricas

Las unidades previas al sistema métrico (p. ej. *piede veneto*, *pes monetalis*, *pied de Roi*, codos) se modelan en `mechanica/units.py` como rangos `(mínimo, máximo, típico)` para propagar su tolerancia a los cálculos en SI.

### Licencia

El código, los modelos, la documentación y los diagramas propios están dedicados al dominio público bajo [CC0 1.0 Universal](LICENSE).

### Citación

Ver [CITATION.cff](CITATION.cff).

---

## English

**Mechanica Antiqua** brings together analytical Python models to evaluate mechanisms, hydraulic systems, structures, and thermal machines documented in historical technical treatises.

### Data Criteria

To avoid mixing information from original sources with calculation assumptions, parameters are classified into five categories:

| Category | Definition |
| :--- | :--- |
| **DOCUMENTED** | Data explicitly stated in the text or dimensioned on the source plate. |
| **INFERRED** | Value deduced from drawing proportions or physical constraints. |
| **ASSUMED** | Parameter adopted to close the physical balance (e.g., friction coefficient). |
| **RECONSTRUCTED** | Geometry adjusted to allow effective motion of the mechanism. |
| **UNKNOWN** | Data absent from sources that cannot be fixed with sufficient support. |

### Historical Units

Pre-metric units (e.g. *piede veneto*, *pes monetalis*, *pied de Roi*, cubits) are modeled in `mechanica/units.py` as `(min, max, typical)` ranges to propagate their tolerance into SI calculations.

### License

All original code, models, documentation, and diagrams are dedicated to the public domain under [CC0 1.0 Universal](LICENSE).

### Citation

See [CITATION.cff](CITATION.cff).
