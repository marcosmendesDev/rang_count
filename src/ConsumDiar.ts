
import { ResultadoNutricional, Refeicao, PERCENTUAIS_REFEICOES } from "./tipos";

export function ConsumoDiario(resultado: ResultadoNutricional): Refeicao[] {
    return Object.entries(PERCENTUAIS_REFEICOES).map(([nome, percentual]) => ({
    nome,
    calorias: Number((resultado.calorias * percentual).toFixed(2)),
    }));
}