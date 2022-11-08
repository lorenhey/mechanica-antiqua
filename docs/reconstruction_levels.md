# Niveles de Reconstrucción / Reconstruction Levels

[Español](#español) · [English](#english)

---

## Español

En Mechanica Antiqua no basta con afirmar que una máquina fue «reconstruida». Es necesario un lenguaje común para indicar **cuánta confianza histórica** respalda cada modelo.

Cada máquina del repositorio tiene asignado un Nivel de Reconstrucción en sus metadatos según la siguiente escala:

### Nivel A: Reconstrucción completamente documentada
- **Fuente:** textos con acotaciones precisas, unidades claras y dibujos técnicos coherentes.
- **Modelo:** casi la totalidad de las medidas provienen de la fuente (*DOCUMENTADO*).
- **Intervención:** mínima. El análisis aplica leyes físicas para verificar el comportamiento (estática, cinemática, hidráulica).
- *Ejemplo:* planos técnicos de finales del s. XVIII o descripciones rigurosas de la Antigüedad con proporciones matemáticamente tabuladas (p. ej., Arquímedes o pasajes selectos de Vitruvio).

### Nivel B: Reconstrucción parcialmente inferida
- **Fuente:** dibujos detallados o descripciones funcionales claras, pero con ausencias puntuales (faltan algunas cotas o detalles de la transmisión interna).
- **Modelo:** las dimensiones principales están documentadas; las secundarias son *INFERIDAS* a partir de proporciones del grabado o convenciones de la época.
- **Intervención:** el ingeniero cierra el sistema adoptando relaciones geométricas consistentes.
- *Ejemplo:* los grandes tratados del Renacimiento (Ramelli, Agricola, Besson). La máquina es comprensible, pero exige decisiones de diseño para construirse.

### Nivel C: Reconstrucción paramétrica o conceptual fuerte
- **Fuente:** bocetos, esquemas incompletos o textos ambiguos donde se entiende el principio de funcionamiento, pero la geometría exacta es hipotética.
- **Modelo:** predominan las dimensiones *SUPUESTAS* o *INFERIDAS* débilmente.
- **Intervención:** la reconstrucción define un espacio paramétrico que evalúa cómo operaría la máquina bajo distintas dimensiones razonables.
- *Ejemplo:* bocetos de Leonardo da Vinci o descripciones breves de Herón.

### Nivel D: Interpretación especulativa
- **Fuente:** textos literarios, crónicas no técnicas o fragmentos arqueológicos aislados.
- **Modelo:** casi la totalidad de la máquina es *RECONSTRUIDA* según la tecnología plausible de la época.
- **Intervención:** máxima. El modelo evalúa la plausibilidad física del relato histórico más que reconstruir un plano literal.
- *Ejemplo:* el autómata de águila de Regiomontano o descripciones literarias medievales.

### Nivel E: Mecanismo imposible
- **Fuente:** dibujos que violan leyes físicas (como móviles perpetuos de Fludd o Villard) o presentan errores topológicos insalvables (engranajes que se traban entre sí).
- **Modelo:** análisis orientado a caracterizar el fallo.
- **Intervención:** demostrar matemática o geométricamente *por qué* la máquina ilustrada no puede operar tal como fue planteada.

---

## English

In Mechanica Antiqua, stating that a machine has been "reconstructed" is not enough. A shared scale is required to express **how much historical confidence** supports each model.

Every machine in the repository carries a Reconstruction Level in its metadata according to the following scale:

### Level A: Fully Documented Reconstruction
- **Source:** texts with explicit dimensions, clear units, and coherent technical drawings.
- **Model:** nearly all dimensions come directly from the source (*DOCUMENTED*).
- **Intervention:** minimal. The analysis applies physical laws to verify performance (statics, kinematics, hydraulics).
- *Example:* late 18th-century technical drawings or rigorous classical descriptions with mathematically tabulated proportions (e.g., Archimedes or selected passages of Vitruvius).

### Level B: Partially Inferred Reconstruction
- **Source:** detailed plates or clear functional descriptions with specific omissions (missing dimensions or internal transmission details).
- **Model:** primary dimensions are documented; secondary dimensions are *INFERRED* from plate proportions or period workshop conventions.
- **Intervention:** the engineer closes the system with consistent geometric relationships.
- *Example:* major Renaissance treatises (Ramelli, Agricola, Besson). The mechanism is clear, but building it requires concrete design decisions.

### Level C: Parametric or Strongly Conceptual Reconstruction
- **Source:** sketches, incomplete schematics, or ambiguous texts where the operating principle is clear, but exact geometry is hypothetical.
- **Model:** dominated by *ASSUMED* or weakly *INFERRED* dimensions.
- **Intervention:** the reconstruction explores a parametric design space to test how the machine behaves across plausible dimensions.
- *Example:* sketches by Leonardo da Vinci or concise descriptions by Heron.

### Level D: Speculative Interpretation
- **Source:** literary texts, non-technical chronicles, or isolated archaeological fragments.
- **Model:** almost the entire machine is *RECONSTRUCTED* based on plausible period technology.
- **Intervention:** maximum. The model tests whether the historical account is physically plausible rather than claiming an exact blueprint.
- *Example:* Regiomontanus's mechanical eagle or poetic medieval accounts.

### Level E: Impossible Mechanism
- **Source:** drawings that violate physical laws (such as perpetual motion devices by Fludd or Villard) or contain unresolvable topological errors (self-locking gear trains).
- **Model:** failure-oriented analytical model.
- **Intervention:** demonstrate mathematically or geometrically *why* the illustrated machine cannot move or operate as claimed.
