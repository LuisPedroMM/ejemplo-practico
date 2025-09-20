# Ejemplo Práctico: Tablas de Decisión + Clases de Equivalencia + Valores Frontera

Este proyecto muestra **en un solo caso práctico** (aprobación de préstamos) cómo aplicar:
- **Tablas de decisión** (reglas de negocio)
- **Clases de equivalencia** (particiones de entradas)
- **Análisis de valores en la frontera** (casos límite)

---

## 📊 Diagrama — Tabla de Decisión
![Tabla de decisión](decision-table.png)

---

## Caso: Aprobación de Préstamo

### Reglas (Tabla de decisión, resumen)
(Se reflejan en el diagrama arriba)

### Clases de equivalencia (entradas)
- **moraActiva**: {true} ⇒ Rechazo; {false} ⇒ evaluar reglas.
- **tipo**: {estudiante, empleado} (otros ⇒ rechazo por seguridad).
- **score**: {<650}, {>=650}.
- **garante**: {true}, {false} (solo estudiante).
- **ingresosVerificados**: {true}, {false} (estudiante sin garante).
- **dti**: {<=35}, {>35} (estudiante sin garante).
- **antiguedadMeses**: {<6}, {>=6} (empleado).

### Valores frontera
- **score**: 649 / 650
- **DTI**: 35 / 36
- **antigüedad**: 5 / 6

Las pruebas cubren:
- Reglas R1..R7 (tabla de decisión)
- **Clases de equivalencia**
- **Valores frontera**

---

## 📁 Estructura
```
ejemplo-practico/
├─ src/
│  └─ prestamo.ts
├─ tests/
│  └─ prestamo.spec.ts
├─ jest.config.ts
├─ tsconfig.json
├─ package.json
├─ README.md
└─ decision-table.png
```

## 🧪 Ejecutar
```bash
npm install
npm test
```
