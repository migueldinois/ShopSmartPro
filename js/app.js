/*
Descrição de cada função:
calcularTotal() Multiplica Valor 01 por Valor 02. Exemplo: preço × quantidade.
desconto() Aplica desconto percentual com base no Valor 02. Fórmula esperada: desconto = (valor01 * valor02) / 100 total = valor01 – desconto
juros() Aplica acréscimo percentual com base no Valor 02. Fórmula esperada: acrescimo = (valor01 * valor02) / 100 total = valor01 + acréscimo
comissao() Calcula a comissão com base percentual utilizando o Valor 02 como taxa aplicada sobre o Valor 01.
*/


const input01 = document.getElementById("valor01")
const input02 = document.getElementById("valor02")

const resultado = document.getElementById("resultado")

function calcularTotal() {
    // Pegando valor do input
    const v1 = parseFloat(input01.value)
    const v2 = parseFloat(input02.value)

    //  Verificando se é numero para continuar
    if (isNaN(v1) || isNaN(v2)) {
        mostrarErroPreencherCampos()
    }
    else {

        // Preco x quantidade
        resultado.style.display = 'flex'

        resultado.innerHTML =
            `
        <ul>
            <li><span>Total da compra</span></li>
            <li>Você está comprando <span>${v2} unidade(s) do produto</span></li>
            <li>O preço de cada unidade é <span>R$${v1}</span> </li>       
            <li>Total: <span>R$${v1 * v2}</span> </li>
        </ul>
        `



    }
};


function desconto() {
    // Pegando valor do input
    const v1 = parseFloat(input01.value)
    const v2 = parseFloat(input02.value)
    // Pegando desconto
    const valorDesconto = (v1 * v2) / 100

    //  Verificando se é numero para continuar
    if (isNaN(v1) || isNaN(v2)) {
        mostrarErroPreencherCampos()
    }
    else {

        resultado.style.display = 'flex'

        resultado.innerHTML =
            `
            <ul>
                <li><span>Total da compra</span></li>
                <li>O valor da compra é <span>R$${v1} </span> </li>
                <li>Você recebeu um desconto de <span>${v2}%</span> </li>       
                <li>Total com desconto: <span>R$${v1 - valorDesconto}</span> </li>
            </ul>
            `



    }
};

function juros() {
    // Pegando valor do input
    const v1 = parseFloat(input01.value)
    const v2 = parseFloat(input02.value)
    // Peganod valor do acrescimo
    const acrescimo = (v1 * v2) / 100


    if (isNaN(v1) || isNaN(v2)) {
        mostrarErroPreencherCampos()
    }
    else {
        resultado.style.display = 'flex'

        resultado.innerHTML =
            `
        <ul>
            <li><span>Total da compra</span></li>
            <li>Você adquiriu um produto de <span>R$${v1}</span> </li>
            <li>Você irá pagar a prazo, acréscimo de: <span>${acrescimo}%</span> </li>       
            <li>Total com acréscimo: <span>R$${v1 + acrescimo}</span> </li>
        </ul>
        `
    }
};


function comissao(){
    const v1 = parseFloat(input01.value)
    const v2 = parseFloat(input02.value)
    // Pegando desconto
    const valorComissao = (v1 * v2) / 100

    //  Verificando se é numero para continuar
    if (isNaN(v1) || isNaN(v2)) {
        mostrarErroPreencherCampos()
    }
    else {


        resultado.style.display = 'flex'

        resultado.innerHTML =
            `
            <ul>
                <li><span>Sua comissão</span></li>
                <li>Você vendeu um produto dê: <span>R$${v1}</span> </li>
                <li>% da sua comissão: <span>${v2}%</span> </li>       
                <li>Comissão final pelo produto: <span>R$${valorComissao}</span> </li>
            </ul>
            `
    }
};
function lucro(){
    const v1 = parseFloat(input01.value)
    const v2 = parseFloat(input02.value)
    // Calculando lucro
    const valorLucro = v1 - v2

    //  Verificando se é numero para continuar
    if (isNaN(v1) || isNaN(v2)) {
        mostrarErroPreencherCampos()
    }
    else {


        resultado.style.display = 'flex'

        resultado.innerHTML =
            `
            <ul>
                <li><span>Lucro por venda</span></li>
                <li>Preço de venda: <span>R$${v1}</span> </li>
                <li>Custo do produto: <span>R$${v2}</span> </li>       
                <li>Lucro final: <span>R$${valorLucro}</span> </li>
            </ul>
            `
    }
};

function limpar(){
    resultado.style.display = 'none'
    input01.value = ''
    input02.value = ''
}

function mostrarErroPreencherCampos(){
    resultado.style.display = 'flex'
    resultado.innerHTML =
        `
        <ul>
            <li><span>ATENÇÃO</span></li>
            <li>Você deve preencher todos os campos!</li>
        </ul>
        `
}