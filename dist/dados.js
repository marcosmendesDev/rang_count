"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dados = Dados;
const pessoa_1 = require("./pessoa");
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const input = (0, prompt_sync_1.default)();
function Conversao(nivel) {
    switch (nivel) {
        case "S":
            return 1.200;
        case "L":
            return 1.375;
        case "M":
            return 1.550;
        case "A":
            return 1.725;
        case "I":
            return 1.900;
        default:
            return 0;
    }
}
function Dados() {
    console.log("=== Aqui analisaremos seus dados ===");
    const idade = Number(input("digite sua idade: "));
    const peso = Number(input("digite sua peso: "));
    const altura = Number(input("digite sua altura: "));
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
    const nivel = input("Digite o seu Nível de Atividade Fisica: ");
    const fatoratvdd = Conversao(nivel);
    let sexo;
    do {
        sexo = input("Qual seu sexo (M/F): ");
        if (sexo !== "M" && sexo !== "F") {
            console.log("Digite apenas M ou F. ");
        }
    } while (sexo !== "M" && sexo !== "F");
    const pessoa = new pessoa_1.Pessoa(idade, peso, altura, sexo, fatoratvdd);
    return pessoa;
}
