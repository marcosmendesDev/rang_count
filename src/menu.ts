
import promptSync from "prompt-sync";
import { Dados } from "./dados";
import { DeficCalMasc, DeficCalFemi } from "./PerderPeso";
import { ConsumoDiario } from "./ConsumDiar";

const input = promptSync();

export function MenuPrincipal(): void {
    console.log("===== C O N T A   R A N G O =====");
    console.log("1. Ganhar Peso");
    console.log("2. Perder Peso");
    console.log("3. Sair");

    const opcao = Number(input("escolha uma opção: "));

    switch (opcao) {
        case 1:
            console.log("Função 'Ganhar Peso' ainda não implementada.");
            break;
        case 2:
            executarPerderPeso();
            break;
        case 3:
            console.log("saindo...");
            break;
        default:
            console.log("opção inválida");
    }
}

function executarPerderPeso(): void {
    const pessoa = Dados();

    const resultado = pessoa.sexo === "M"
    ? DeficCalMasc(pessoa)
    : DeficCalFemi(pessoa);

    const refeicoes = ConsumoDiario(resultado);

    console.log("\n=== Seu plano de calorias ===");
    refeicoes.forEach((r) => console.log(`${r.nome}: ${r.calorias} kcal`));
}