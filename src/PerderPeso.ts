
import { Pessoa } from "./pessoa";
import { ResultadoNutricional } from "./tipos";

export function DeficCalMasc(pessoa: Pessoa): ResultadoNutricional {

    const bmr = 10 * pessoa.peso + 6.25 * pessoa.altura - 5 * pessoa.idade + 5;

    const tdee = bmr * pessoa.fatorAtvdd;
    const calorias = tdee - 500;

    const proteina = 1.8 * pessoa.peso;
    const gordura = 0.8 * pessoa.peso;

    const carboidrato = (calorias - (4 * proteina + gordura)) / 4;
    const fibras = (14 * calorias) / 100;

    return { bmr, tdee, calorias, proteina, gordura, carboidrato, fibras };
}

export function DeficCalFemi(pessoa: Pessoa): ResultadoNutricional {
    const bmr = 10 * pessoa.peso + 6.25 * pessoa.altura - 5 * pessoa.idade - 161;
    const tdee = bmr * pessoa.fatorAtvdd;
    
    const calorias = tdee - 500;
    const proteina = 1.6 * pessoa.peso;
    const gordura = 0.8 * pessoa.peso;
    const carboidrato = (calorias - (4 * proteina + gordura)) / 4;
    const fibras = (14 * calorias) / 100;

    return { bmr, tdee, calorias, proteina, gordura, carboidrato, fibras };
}