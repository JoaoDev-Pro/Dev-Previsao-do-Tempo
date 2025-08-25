let chave = "93f37e2317887b64989e75e0909932ec";

function colocarNaTela(dados) {
    console.log(dados);
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temperature").innerHTML = Math.floor(dados.main.temp) + "°C";
    document.querySelector(".description").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
    document.querySelector(".vento").innerHTML = "Vento: " + Math.floor(dados.wind.speed * 3.6) + " km/h";
    document.querySelector(".sensacao").innerHTML = "Sensação: " + Math.floor(dados.main.feels_like) + "°C";
    document.querySelector(".icone").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";

    // Calcular horário local
    const timestamp = (dados.dt + dados.timezone) * 1000;
    const data = new Date(timestamp);
    const horas = data.getUTCHours().toString().padStart(2, "0");
    const minutos = data.getUTCMinutes().toString().padStart(2, "0");
    document.querySelector(".horario").innerHTML = `Horário local: ${horas}:${minutos}`;
}

async function buscarCidade(cidade) {
    try {
        let resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&lang=pt_br&units=metric`);
        let dados = await resposta.json();

        if (dados.cod === "404") {
            alert("Cidade não encontrada. Tente novamente.");
            return;
        }

        colocarNaTela(dados);
    } catch (erro) {
        alert("Erro ao buscar os dados do clima.");
        console.error(erro);
    }
}

function cliqueiNoBotao() {
    let cidade = document.querySelector(".input-cidade").value;
    buscarCidade(cidade);
}

async function buscarPorGeolocalizacao(lat, lon) {
    try {
        let resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${chave}&lang=pt_br&units=metric`);
        let dados = await resposta.json();
        colocarNaTela(dados);
    } catch (erro) {
        alert("Erro ao obter clima pela localização.");
        console.error(erro);
    }
}

// Geolocalização automática
function pegarLocalizacao() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((posicao) => {
            const lat = posicao.coords.latitude;
            const lon = posicao.coords.longitude;
            buscarPorGeolocalizacao(lat, lon);
        }, () => {
            alert("Não foi possível obter a localização. Digite a cidade manualmente.");
        });
    } else {
        alert("Geolocalização não é suportada neste navegador.");
    }
}

// Buscar ao clicar no botão
window.onload = pegarLocalizacao;

// Buscar ao pressionar ENTER no input
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".input-cidade").addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            cliqueiNoBotao();
        }
    });
});

