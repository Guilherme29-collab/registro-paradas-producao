const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let historicoParadas = [];

console.log("-----------------------------------------");
console.log("SISTEMA DE REGISTRO DE PARADAS - PRODUÇÃO");
console.log("-----------------------------------------");

function exibirMenu() {
    console.log("\n1 - Registrar Nova Parada");
    console.log("2 - Listar Relatório");
    console.log("3 - Finalizar Parada (Retorno)");
    console.log("0 - Sair");

    rl.question("\nEscolha uma opção: ", (opcao) => {
        switch (opcao) {
            case "1": registrarParada(); break;
            case "2": listarParadas(); break;
            case "3": finalizarParada(); break;
            case "0":
                console.log("Encerrando sistema... Bom descanso!");
                rl.close();
                break;
            default:
                console.log("Opção inválida!");
                exibirMenu();
                break;
        }
    });
}

function registrarParada() {
    rl.question("Qual o número ou nome da máquina? ", (maquina) => {
        rl.question("Qual o motivo da parada? (ex: Troca de Molde, Manutenção): ", (motivo) => {
            
            const novaParada = {
                maquina: maquina.toUpperCase(),
                motivo: motivo,
                horaInicio: new Date().toLocaleTimeString(),
                data: new Date().toLocaleDateString(),
                miliInicio: Date.now(), // 🌟 Registra o milissegundo exato do início
                status: "Parada ⚠️"
            };

            historicoParadas.push(novaParada);

            console.log(`\n✅ Sucesso: Parada da máquina ${maquina} registrada às ${novaParada.horaInicio}!`);
            exibirMenu();
        });
    });
}

function listarParadas() {
    console.log("\n=========================================");
    console.log("       RELATÓRIO DE PARADAS ATIVAS       ");
    console.log("=========================================");

    if (historicoParadas.length === 0) {
        console.log("🟢 Nenhuma máquina parada no momento! Linhas operando 100%.");
        exibirMenu();
        return;
    }

    historicoParadas.forEach((parada, index) => {
        console.log(`[Reg nº ${index + 1}]`);
        console.log(`🔹 Máquina: ${parada.maquina}`);
        console.log(`🛠️  Motivo:  ${parada.motivo}`);
        console.log(`⏱️  Início:  ${parada.horaInicio} no dia ${parada.data}`);
        console.log(`🚨 Status:  ${parada.status}`);
        console.log("-----------------------------------------");
    });

    exibirMenu();
}

function finalizarParada() {
    if (historicoParadas.length === 0) {
        console.log("\n❌ Não hay paradas registradas para finalizar.");
        exibirMenu();
        return;
    }

    console.log("\n--- FINALIZAR REGISTRO ---");
    historicoParadas.forEach((p, i) => {
        console.log(`${i + 1} - Máquina: ${p.maquina} (Status: ${p.status})`);
    });

    rl.question("\nDigite o número do registro que deseja encerrar: ", (num) => {
        let index = parseInt(num) - 1;

       
        if (historicoParadas[index]) {
            if (historicoParadas[index].miliInicio === null) {
                console.log("\n⚠️ Esse registro já foi finalizado anteriormente.");
            } else {
                let agora = new Date();
                let horaFim = agora.toLocaleTimeString();
                let miliFim = Date.now(); // 🌟 

                
                let tempoMilissegundos = miliFim - historicoParadas[index].miliInicio;
                let tempoMinutos = (tempoMilissegundos / 1000 / 60).toFixed(1); 

                
                historicoParadas[index].status = `Operando ✅ (Parou por ${tempoMinutos} min)`;
                historicoParadas[index].horaFim = horaFim;
                
                
                historicoParadas[index].miliInicio = null; 

                console.log(`\n🎉 Máquina ${historicoParadas[index].maquina} voltou a rodar às ${horaFim}!`);
                console.log(`⏱️ Tempo total de setup/parada: ${tempoMinutos} minutos.`);
            }
        } else {
            console.log("\n⚠️ Registro não encontrado.");
        }
        exibirMenu();
    });
}


exibirMenu();

function classificarParada(motivo) {
    if (motivo === "Troca de molde" || motivo === "Manutenção preventiva") {
        return "Parada Planejada";
    } else {
        return "Parada NÃO Planejada (Alerta!)";
    }
}

function calcularPrejuizo(horasParadas, custoPorHora) {
    return horasParadas * custoPorHora;
}

function gerarRelatorio(listaDeParadas) {
    let prejuizoTotalGeral = 0;
    let totalHorasParadas = 0;

    console.log("\n=========================================");
    console.log("   RELATÓRIO CONSOLIDADO DE PARADAS      ");
    console.log("=========================================");

    
    for (let parada of listaDeParadas) {
        let prejuizoDaParada = calcularPrejuizo(parada.horas, parada.custoHora);
        let tipo = classificarParada(parada.motivo);

       
        prejuizoTotalGeral += prejuizoDaParada;
        totalHorasParadas += parada.horas;

        
        console.log(`> Máquina: ${parada.maquina} | Motivo: ${parada.motivo} (${tipo})`);
        console.log(`  Tempo: ${parada.horas}h | Prejuízo: R$ ${prejuizoDaParada.toFixed(2)}`);
        console.log("-----------------------------------------");
    }

   
    console.log("=========================================");
    console.log(` TOTAL DE HORAS PARADAS: ${totalHorasParadas}h`);
    console.log(` PREJUÍZO TOTAL DO DIA:  R$ ${prejuizoTotalGeral.toFixed(2)}`);
    console.log("=========================================\n");
}

let historicoDoDia = [
    { maquina: "INJ-01", motivo: "Troca de molde", horas: 1.5, custoHora: 100 },
    { maquina: "INJ-05", motivo: "Queda de energia", horas: 2.0, custoHora: 150 },
    { maquina: "INJ-03", motivo: "Falta de matéria-prima", horas: 0.5, custoHora: 120 }
];

gerarRelatorio(historicoDoDia);