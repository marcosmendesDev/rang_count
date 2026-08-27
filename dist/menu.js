"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuPrincipal = MenuPrincipal;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const dados_1 = require("./dados");
const PerderPeso_1 = require("./PerderPeso");
const ConsumDiar_1 = require("./ConsumDiar");
const input = (0, prompt_sync_1.default)();
function MenuPrincipal() {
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
function executarPerderPeso() {
    const pessoa = (0, dados_1.Dados)();
    const resultado = pessoa.sexo === "M"
        ? (0, PerderPeso_1.DeficCalMasc)(pessoa)
        : (0, PerderPeso_1.DeficCalFemi)(pessoa);
    const refeicoes = (0, ConsumDiar_1.ConsumoDiario)(resultado);
    console.log("\n=== Seu plano de calorias ===");
    refeicoes.forEach((r) => console.log(`${r.nome}: ${r.calorias} kcal`));
}
