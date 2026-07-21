import devpet from '../img/devpet_img.png'
import cripto from '../img/cripto.png'

const projetos = [
    {
        id: 1,
        nome: "Dev Pet",
        descricao: "Dev Pet é um e-commerce de produtos para pets desenvolvido com React e JavaScript. O projeto conta com carrinho de compras utilizando Context API, controle de quantidades, cálculo de subtotais e valor total, além de uma interface responsiva construída com Tailwind CSS.",
        link: "https://dev-petshop-dusky.vercel.app/",
        imagem: devpet,
        repositorio: 'https://github.com/avinicius19/dev-petshop'
    },
    {
        id: 2,
        nome: "Cripto-App",
        descricao: " CryptoApp é uma aplicação desenvolvida com React + TypeScript para visualização de criptomoedas em tempo real utilizando a API da CoinCap. O projeto permite listar ativos, navegar entre moedas e visualizar informações detalhadas de cada criptomoeda de forma dinâmica e responsiva. Este também foi meu primeiro projeto utilizando TypeScript, reforçando meus conhecimentos em tipagem, organização de código e um desenvolvimento mais escalável.",
        link: "https://cripto-app-dsyh.vercel.app/",
        imagem: cripto,
        repositorio: 'https://github.com/avinicius19/cripto-app'
    },

]

export default projetos