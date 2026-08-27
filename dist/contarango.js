"use strict";
// menu principal
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
function MenuPrincipal() {
    console.log("=== CONTA RANGO ===");
    console.log("");
    console.log("1. Perder pneuzinhos");
    console.log("");
    console.log("2. Ficar no Gigante");
    console.log("");
    console.log("3. Sair");
    console.log("");
    const escolha = Number(prompt("escolha uma opção: "));
    if (escolha == 1) {
        MenuPerderPeso();
    }
    else if (escolha == 2) {
        // MenuGanharPeso();
    }
    else if (escolha == 3) {
        console.log("Saindo...");
    }
    else {
        console.log("opção inválida");
        MenuPrincipal();
    }
}
MenuPrincipal();
function MenuPerderPeso() {
    console.log(" Aqui você saberá o quanto de calorias você deve comer por dia");
    console.log("");
    console.log("");
    console.log(" Antes vamos analizar seus Dados");
    console.log("");
    console.log("");
    const peso = Number(prompt("qual seu peso(KG)?"));
    console.log("");
    const altura = Number(prompt("qual sua altura(cm)?"));
    console.log("");
    const idade = Number(prompt("qual a sua idade?"));
    console.log("");
    if (isNaN(peso) || isNaN(altura) || isNaN(idade)) {
        console.log("Dados inválidos. Tente novamente.");
        return MenuPerderPeso();
    }
    console.log("nivel de atividade fisica");
    console.log("");
    console.log("sedentário (S), pouquissimo ou nenhuma atividade fisica");
    console.log("");
    console.log("leve (L), faz atividade fisica de vez em quando");
    console.log("");
    console.log("Moderado(M), faz com media frequencia");
    console.log("");
    console.log("Alto (A), bastante frequência");
    console.log("");
    console.log("Intenso (I), Minha vida se resume a isso");
    console.log("");
    const escolha = prompt("Escolha uma das opções acima: ")?.toUpperCase();
    let fatorAtividade = 0;
    if (escolha === "S") {
        fatorAtividade = 1.200;
    }
    else if (escolha === "L") {
        fatorAtividade = 1.375;
    }
    else if (escolha === "M") {
        fatorAtividade = 1.550;
    }
    else if (escolha === "A") {
        fatorAtividade = 1.725;
    }
    else if (escolha === "I") {
        fatorAtividade = 1.900;
    }
    if (fatorAtividade === 0) {
        console.log("Opção de atividade inválida.");
        return MenuPerderPeso();
    }
    const sexo = prompt("Você é Homem (H) ou mulher (M) ?")?.toUpperCase();
    if (sexo === "H") {
        let BRM = 10 * peso + 6.25 * altura - 5 * idade + 5;
        console.log("BRM : ", BRM);
        console.log("");
        let TDEE = BRM * fatorAtividade;
        console.log("TDEE : ", TDEE);
        console.log("");
        let calorias = (BRM * fatorAtividade) - 500;
        console.log("calorias: ", calorias);
        console.log("");
        let proteina = 1.8 * peso;
        console.log("proteinas:", proteina);
        console.log("");
        let gordura = 0.8 * peso;
        console.log("gordura: ", gordura);
        console.log("");
        let carboidrato = (calorias - (4 * proteina + 9 * gordura)) / 4;
        console.log("carboidratos: ", carboidrato);
        console.log("");
        let fibras = 14 * calorias / 100;
        console.log("fibras: ", fibras);
        console.log("");
        function consumoDiario() {
            let cafe = calorias * 0.25;
            console.log("o total de calorias no café da manhã é: ", cafe);
            console.log("");
            let almoco = calorias * 0.35;
            console.log("o total de calorias no almoço é: ", almoco);
            console.log("");
            let lanche = calorias * 0.15;
            console.log("o total de calorias no lanche da tarde é: ", lanche);
            console.log("");
            let jantar = calorias * 0.25;
            console.log("o total de calorias no jantar é: ", jantar);
            console.log("");
        }
        consumoDiario();
    }
    else if (sexo === "M") {
        let BRM = 10 * peso + 6.25 * altura - 5 * idade - 161;
        console.log("BRM : ", BRM);
        let TDEE = BRM * fatorAtividade;
        console.log("TDEE : ", TDEE);
        let calorias = (BRM * fatorAtividade) - 500;
        console.log("calorias: ", calorias);
        let proteina = 1.8 * peso;
        console.log("proteinas:", proteina);
        let gordura = 0.8 * peso;
        console.log("gordura: ", gordura);
        let carboidrato = (calorias - (4 * proteina + 9 * gordura)) / 4;
        console.log("carboidratos: ", carboidrato);
        let fibras = 14 * calorias / 100;
        console.log("fibras: ", fibras);
        function consumoDiario() {
            let cafe = calorias * 0.25;
            console.log("o total de calorias no café da manhã é: ", cafe);
            let almoco = calorias * 0.35;
            console.log("o total de calorias no almoço é: ", almoco);
            let lanche = calorias * 0.15;
            console.log("o total de calorias no lanche da tarde é: ", lanche);
            let jantar = calorias * 0.25;
            console.log("o total de calorias no jantar é: ", jantar);
        }
        consumoDiario();
    }
    else {
        console.log("opção inválida");
        return MenuPerderPeso();
    }
}
// listas :: const lista : number[] = [] 
