"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsumoDiario = ConsumoDiario;
const tipos_1 = require("./tipos");
function ConsumoDiario(resultado) {
    return Object.entries(tipos_1.PERCENTUAIS_REFEICOES).map(([nome, percentual]) => ({
        nome,
        calorias: Number((resultado.calorias * percentual).toFixed(2)),
    }));
}
