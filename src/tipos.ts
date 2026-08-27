
export interface ResultadoNutricional {
    bmr: number;
    tdee: number;
    calorias: number;
    proteina: number;
    gordura: number;
    carboidrato: number;
    fibras: number;
}

export interface Refeicao {
    nome: string;
    calorias: number;
}

export const PERCENTUAIS_REFEICOES: Record<string, number> = {
    "Café da manhã": 0.25,
    "Almoço": 0.35,
    "Lanche da tarde": 0.15,
    "Jantar": 0.25,
};