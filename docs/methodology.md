# Metodología de Reconstrucción / Reconstruction Methodology

[Español](#español) · [English](#english)

---

## Español

En *Mechanica Antiqua*, reconstruir una máquina antigua no significa simplemente «dibujarla en 3D». Significa someter un documento histórico al escrutinio de la física y la geometría modernas sin falsificar las fuentes.

El proyecto se rige por cinco principios metodológicos:

### 1. Principio de honestidad histórica

**Bajo ninguna circunstancia se inventa evidencia.**
Si el autor original no indicó el número de dientes de un engranaje, la reconstrucción debe declarar explícitamente que el número de dientes fue *inferido* para habilitar el cálculo cinemático.

Toda medida, afirmación o comportamiento se clasifica en una de cinco categorías y queda registrada en el código y en la ficha de la máquina:

- **DOCUMENTADO:** aparece explícitamente en el texto original o en las acotaciones de la lámina.
- **INFERIDO:** no está explícito, pero se deduce razonablemente de proporciones del dibujo, leyes físicas o el contexto tecnológico de la época (p. ej., diámetro de eje deducido por proporción visual respecto de una rueda de 2 m).
- **SUPUESTO:** información introducida para cerrar un cálculo o simulación (p. ej., coeficiente de fricción de 0.2 para apoyos de madera).
- **RECONSTRUIDO:** geometría o pieza adaptada a partir de las premisas anteriores para permitir el movimiento efectivo.
- **DESCONOCIDO:** dato ausente en las fuentes que no se completa con conjeturas cosméticas.

### 2. El texto original y la imagen

Tanto el texto como la imagen (grabado o dibujo) son fuentes primarias, pero con frecuencia se contradicen. Los artistas renacentistas solían alterar la perspectiva para mostrar piezas ocultas, distorsionando proporciones reales.
Cuando texto e imagen entran en conflicto, la reconstrucción documenta ambos y justifica cuál se prioriza. Las transcripciones y traducciones nunca reemplazan al original: se presentan yuxtapuestas.

### 3. Análisis sobre estética

El objetivo de los modelos no es el fotorrealismo. No se agregan texturas decorativas. La representación refleja la naturaleza analítica del estudio: geometría pura, vectores, diagramas cinemáticos y datos en crudo. Se prioriza un diagrama 2D matemáticamente consistente antes que un modelo 3D con suposiciones ornamentales.

### 4. Unidades de medida y parámetros

Siempre que es posible se parte de las unidades originales (pies, palmos, libras) mediante `mechanica.units`, propagando su incertidumbre espacial y temporal (un *piede* veneciano del siglo XVI no equivale a un *pied* parisino del XVIII).
Las conversiones al Sistema Internacional (SI) se efectúan internamente para resolver la física subyacente, preservando la trazabilidad con el tratado fuente.

### 5. El contraste físico

La etapa final de toda reconstrucción es el contraste crítico. Si Vitruvio afirma que una máquina eleva un volumen determinado de agua, el modelo hidráulico evalúa esa afirmación. Si el modelo indica imposibilidad o discrepancia, se investiga si responde a una exageración teórica del autor o a supuestos modernos de rozamiento e ineficiencia.

---

## English

In *Mechanica Antiqua*, reconstructing an early machine does not mean merely "drawing it in 3D". It means subjecting a historical document to the scrutiny of modern physics and geometry without falsifying the source record.

The project follows five methodological principles:

### 1. Principle of Historical Honesty

**Under no circumstances is evidence fabricated.**
If the original author did not specify the tooth count of a gear, the reconstruction must explicitly declare that the tooth count was *inferred* to enable kinematic calculation.

Every dimension, claim, or behavior is classified into one of five categories and recorded in both the code and the machine sheet:

- **DOCUMENTED (`DOCUMENTADO`):** explicitly stated in the original text or dimensioned on the source plate.
- **INFERRED (`INFERIDO`):** not explicit, but reasonably deduced from drawing proportions, physical laws, or period craft conventions (e.g., shaft diameter deduced from visual proportion relative to a 2 m wheel).
- **ASSUMED (`SUPUESTO`):** parameter introduced to close a calculation or simulation (e.g., friction coefficient of 0.2 for wooden bearings).
- **RECONSTRUCTED (`RECONSTRUIDO`):** geometry or component adapted from the preceding premises to permit non-binding motion.
- **UNKNOWN (`DESCONOCIDO`):** data absent from the sources and left explicitly unresolved without cosmetic conjecture.

### 2. Original Text and Image

Both text and image (engraving or manuscript drawing) are primary sources, yet they often contradict each other. Renaissance illustrators frequently altered perspective to reveal hidden parts, distorting real proportions.
When text and image conflict, the reconstruction documents both and justifies which one takes precedence. Transcriptions and translations never replace the original; they are presented alongside it.

### 3. Analysis Over Aesthetics

The goal of the models is not photorealism. No decorative textures are added. Visual presentation reflects the analytical nature of the project: clean geometry, vectors, kinematic diagrams, and raw data. A mathematically consistent 2D diagram is preferred over a 3D model filled with ornamental assumptions.

### 4. Units of Measurement and Parameters

Whenever possible, analysis starts from the original units (feet, palms, pounds) using `mechanica.units`, propagating their spatial and temporal uncertainty (a 16th-century Venetian *piede* is not equal to an 18th-century Parisian *pied*).
Conversions to the International System (SI) are performed internally to solve the underlying physics while preserving traceability to the source treatise.

### 5. Physical Contrast

The final stage of every reconstruction is critical physical verification. If Vitruvius claims a machine lifts a given volume of water, the hydraulic model evaluates that claim. When the model indicates impossibility or discrepancy, we investigate whether it stems from a theoretical overstatement by the author or from modern assumptions about friction and efficiency.
