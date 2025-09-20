export type TipoSolicitante = "estudiante" | "empleado";

export interface Solicitud {
  moraActiva: boolean;
  score: number;
  tipo: TipoSolicitante;

  garante?: boolean;
  ingresosVerificados?: boolean;
  dti?: number;

  antiguedadMeses?: number;
}

export function puedeAprobarPrestamo(s: Solicitud): boolean {
  if (s.moraActiva) return false;

  if (s.tipo === "estudiante") {
    if (s.garante) return true;

    const tieneScore = s.score >= 650;
    const ingresosOK = !!s.ingresosVerificados;
    const dtiValor = s.dti ?? Infinity;
    const dtiOK = dtiValor <= 35;

    return tieneScore && ingresosOK && dtiOK;
  }

  if (s.tipo === "empleado") {
    const tieneScore = s.score >= 650;
    const antigOK = (s.antiguedadMeses ?? 0) >= 6;
    return tieneScore && antigOK;
  }

  return false;
}
