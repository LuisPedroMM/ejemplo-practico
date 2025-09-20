import { puedeAprobarPrestamo, Solicitud } from "../src/prestamo";

describe("Ejemplo práctico préstamo", () => {
  // --- Tabla de decisión ---
  it("R1: Mora activa -> Rechazar", () => {
    const s: Solicitud = { moraActiva: true, score: 700, tipo: "empleado", antiguedadMeses: 12 };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("R2: Estudiante con garante -> Aprobar", () => {
    const s: Solicitud = { moraActiva: false, score: 300, tipo: "estudiante", garante: true };
    expect(puedeAprobarPrestamo(s)).toBe(true);
  });

  it("R3: Estudiante sin garante cumple todo -> Aprobar", () => {
    const s: Solicitud = {
      moraActiva: false, score: 700, tipo: "estudiante",
      garante: false, ingresosVerificados: true, dti: 35
    };
    expect(puedeAprobarPrestamo(s)).toBe(true);
  });

  it("R4: Estudiante sin garante falla DTI -> Rechazar", () => {
    const s: Solicitud = {
      moraActiva: false, score: 700, tipo: "estudiante",
      garante: false, ingresosVerificados: true, dti: 36
    };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("R5: Empleado cumple score y antigüedad -> Aprobar", () => {
    const s: Solicitud = { moraActiva: false, score: 650, tipo: "empleado", antiguedadMeses: 6 };
    expect(puedeAprobarPrestamo(s)).toBe(true);
  });

  it("R6: Empleado antigüedad 5 -> Rechazar", () => {
    const s: Solicitud = { moraActiva: false, score: 800, tipo: "empleado", antiguedadMeses: 5 };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("R7: Empleado score 649 y antig>=6 -> Rechazar", () => {
    const s: Solicitud = { moraActiva: false, score: 649, tipo: "empleado", antiguedadMeses: 12 };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  // --- Cobertura extra para 100% ---
  it("Estudiante sin garante con ingresos=false -> Rechazar", () => {
    const s: Solicitud = {
      moraActiva: false,
      score: 720,
      tipo: "estudiante",
      garante: false,
      ingresosVerificados: false,
      dti: 20,
    };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("Estudiante sin garante con dti undefined -> Rechazar", () => {
    const s: Solicitud = {
      moraActiva: false,
      score: 720,
      tipo: "estudiante",
      garante: false,
      ingresosVerificados: true,
      // dti omitido => Infinity internamente
    };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("Estudiante sin garante con score=649 -> Rechazar", () => {
    const s: Solicitud = {
      moraActiva: false,
      score: 649,
      tipo: "estudiante",
      garante: false,
      ingresosVerificados: true,
      dti: 20,
    };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("Empleado con score OK pero antigüedad undefined -> Rechazar", () => {
    const s: Solicitud = {
      moraActiva: false,
      score: 800,
      tipo: "empleado",
      // antiguedadMeses omitido => 0 internamente
    };
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });

  it("Tipo desconocido -> Rechazar (cubre return final)", () => {
    const s = {
      moraActiva: false,
      score: 800,
      tipo: "contratista", // tipo no esperado
    } as unknown as Solicitud;
    expect(puedeAprobarPrestamo(s)).toBe(false);
  });
});
