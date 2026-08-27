

import { Pessoa } from "./pessoa";

import promptSync from "prompt-sync";

const input = promptSync();

function Conversao(nivel: string): number{
    switch (nivel){
        case "S":
            return 1.200;
        case "L":
            return 1.375;
        case "M":
            return 1.550
        case "A":
            return 1.725
        case "I":
            return 1.900
        default:
            return 0
    }
}

export function Dados(): Pessoa {

    console.log("=== Aqui analisaremos seus dados ===")

    const idade = Number(input("digite sua idade: "))
    const peso = Number(input("digite sua peso: "))
    const altura = Number(input("digite sua altura: "))

    
    
    
    
    console.log("nivel de atividade fisica")
    console.log("")
    
    console.log("sedentário (S), pouquissimo ou nenhuma atividade fisica")
    console.log("")
    console.log("leve (L), faz atividade fisica de vez em quando")
    console.log("")
    console.log("Moderado(M), faz com media frequencia")
    console.log("")
    console.log("Alto (A), bastante frequência")
    console.log("")
    console.log("Intenso (I), Minha vida se resume a isso")
    console.log("")


    const nivel = input("Digite o seu Nível de Atividade Fisica: ")

    const fatoratvdd = Conversao(nivel)

    let sexo:string
    
    do{
        sexo = input("Qual seu sexo (M/F): ")
    
        if(sexo !== "M" && sexo !== "F"){
            console.log("Digite apenas M ou F. ")
        
        }
    }
    while(sexo !== "M" && sexo !== "F")

    const pessoa = new Pessoa(idade, peso, altura, sexo, fatoratvdd)

    return pessoa

}