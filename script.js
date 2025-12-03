const panetone1 = {
    nome: 'Panetone Simples',
    descricao: 'Perfeito para um natal simples',
    preco: 34.99,
    img: './assets/images/panetones/4-panetone.jpg',
    id: 0
}
const panetone2 = {
    nome: 'Panetone Médio',
    descricao: 'Feito para uma ceia',
    preco: 46.99,
    img: './assets/images/panetones/3-panetone.jpg',
    id: 1
}
const panetone3 = {
    nome: 'Panetone Grande',
    descricao: 'Feito para uma grande familia',
    preco: 59.99,
    img: './assets/images/panetones/2-panetone.jpg',
    id: 2
}
const panetone4 = {
    nome: 'Panetone Top',
    descricao: 'O melhor para uma carteira maior',
    preco: 119.99,
    img: './assets/images/panetones/1-panetone.jpg',
    id: 3
}

const arvore1 = {
    nome: 'Arvore Simples',
    descricao: 'Uma arvore de natal boa e barata',
    preco: 224.99,
    img: './assets/images/arvore/3-arvore.jpg',
    id: 4
}
const arvore2 = {
    nome: 'Arvore De natal',
    descricao: 'Uma arvore de natal de qualidade',
    preco: 299.99,
    img: './assets/images/arvore/2-arvore.jpg',
    id: 5
}
const arvore3 = {
    nome: 'Arvore Boa',
    descricao: 'Uma arvore de natal muito boa',
    preco: 349.99,
    img: './assets/images/arvore/4-arvore.jpg',
    id: 6
}
const arvore4 = {
    nome: 'Arvore Top',
    descricao: 'Uma arvore de natal Top',
    preco: 499.99,
    img: './assets/images/arvore/1-arvore.jpg',
    id: 7
}

const loja = [panetone1, panetone2, panetone3, panetone4, arvore1, arvore2, arvore3, arvore4]

// console.log(panetones)

const cardsLoja = document.querySelector('.loja .cards')

loja.map((loja) => (
    // console.log(loja.nome)
    cardsLoja.innerHTML += `
    <div class="card">
        <div class="imagem">
            <img src="${loja.img}" alt="imagem do ${loja.nome}">
        </div>
            <div class="texto">
                <h3>${loja.nome}</h3>
                <p>${loja.descricao}</p>
                <p class="preco">${loja.preco}</p>
        </div>
    </div>
    `
))