# Unidades Históricas / Historical Units

[Español](#español) · [English](#english)

---

## Español

Uno de los errores más frecuentes en la historia de la ingeniería es asumir que un «pie» (*foot*, *piede*, *pied*, *Fuß*) de un tratado antiguo equivale exactamente a 0.3048 metros. La estandarización es moderna: antes del sistema métrico, las unidades de medida variaban entre países, entre ciudades vecinas e incluso dentro de la misma ciudad según el gremio.

Para mantener el principio de honestidad histórica, Mechanica Antiqua implementa un sistema de gestión de unidades en `mechanica/units.py` que propaga explícitamente la incertidumbre.

### Cómo funciona el sistema

Nunca asignamos un valor escalar único a una unidad histórica sin contexto. En cambio, utilizamos la clase `Length` (y las definiciones de unidades históricas asociadas), que exige procedencia y período:

```python
from mechanica.units import Length

rueda_diametro = Length(
    value=4.5,
    unit="piede",
    region="Italy_Veneto",
    period="16th_century",
    source="Agostino Ramelli, 1588"
)
```

Cuando el motor de cálculo convierte esta medida a metros para resolver una ecuación cinemática, consulta su tabla topográfica. Si existe una equivalencia documentada para esa región y época (por ejemplo, el *piede veneto* de 0.347 m), la utiliza.

Si la región exacta es incierta, el sistema adopta un rango empírico (por ejemplo, el pie europeo general entre 0.28 m y 0.35 m). El resultado de la simulación se expresa entonces como un intervalo de confianza (p. ej., un caudal estimado entre 45 y 65 litros por minuto).

### Unidades documentadas actualmente

La base de datos embebida contiene definiciones operativas para:

- **Piede (Italia, Renacimiento):** variaciones desde el *Piede Romano* (0.296 m) hasta el *Piede Veneto* (0.347 m).
- **Pied de Roi (Francia):** aprox. 0.3248 m.
- **Braccio (Italia):** altamente variable; *braccio* florentino (0.58 m) frente al milanés (0.59 m).
- **Digit / Dedo / Digitus:** submúltiplos del pie.

### La trampa de las proporciones

Muchas máquinas antiguas no dependen de medidas absolutas para su análisis cinemático. Las relaciones de transmisión y las ventajas mecánicas suelen depender puramente de **proporciones** (relación entre diámetros $D_1$ y $D_2$).

Cuando un modelo depende únicamente de proporciones, el motor opera algebraicamente y elimina el error introducido por la conversión de unidades absolutas.

---

## English

One of the most common errors in the history of engineering is assuming that a "foot" (*foot*, *piede*, *pied*, *Fuß*) in an early treatise equals exactly 0.3048 meters. Standardization is modern: before the metric system, units of measure varied across countries, neighboring cities, and even guilds within the same city.

To uphold historical honesty, Mechanica Antiqua implements a unit-management system in `mechanica/units.py` that explicitly propagates dimensional uncertainty.

### How the System Works

We never assign an unqualified scalar value to a historical unit. Instead, we use the `Length` class (and its underlying historical unit definitions), which carries regional and temporal context:

```python
from mechanica.units import Length

rueda_diametro = Length(
    value=4.5,
    unit="piede",
    region="Italy_Veneto",
    period="16th_century",
    source="Agostino Ramelli, 1588"
)
```

When the calculation engine converts a dimension to meters to solve a kinematic equation, it looks up the topographical table. If a documented equivalence exists for that region and period (for example, the Venetian *piede veneto* at 0.347 m), it applies it.

When the exact region is uncertain, the system adopts an empirical range (for example, a general European foot spanning 0.28 m to 0.35 m). The simulation result is then reported as a confidence interval (e.g., an estimated flow rate between 45 and 65 liters per minute).

### Currently Documented Units

The built-in database includes operational definitions for:

- **Piede (Italy, Renaissance):** spanning from the *Piede Romano* (0.296 m) to the *Piede Veneto* (0.347 m).
- **Pied de Roi (France):** approx. 0.3248 m.
- **Braccio (Italy):** highly variable; Florentine *braccio* (0.58 m) vs. Milanese *braccio* (0.59 m).
- **Digit / Dedo / Digitus:** subdivisions of the foot.

### The Trap of Proportions

Many historical machines do not depend on absolute dimensions for kinematic analysis. Transmission ratios and mechanical advantages often depend purely on **proportions** (ratios between diameters $D_1$ and $D_2$).

Whenever a model relies strictly on proportions, the engine operates algebraically, eliminating the error introduced by absolute unit conversion.
