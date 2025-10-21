let imagemVizualizacao = document.querySelector('#visualizacao img');
let imagemSelecionada = 1;
let tamanhoSelecionado = 1;
let corPulseira = 1;
let msgTitulo = document.querySelector('#opcoes-produto h1');
let caixaPequena = '41 mm';
let caixaGrande = '45 mm';
let corSelecionada_Text = document.querySelector('.cores h2');

const SelecionarImagem = () => {
    let opcaoSelecionada = document.querySelector('input[name="opcao-imagem"]:checked')
        .id.split('-')[0]; // Corrigido para pegar o índice corretamente, pega o primeiro element e separa com o seguinte delimitador '-'.

    imagemSelecionada = Number(opcaoSelecionada);
    atualizarCor();
    imagemVizualizacao.classList.add('visualizacao');
    //teste. 


}

function mudarTamanho() {
    let opcaoTamanho = document.querySelector('input[name="opcao-tamanho"]:checked')
        .id.split('-')[0]; // Corrigido para pegar o índice corretamente

    tamanhoSelecionado = Number(opcaoTamanho);

    if (tamanhoSelecionado >= 1) {
        imagemVizualizacao.classList.remove('visualizacao');
        imagemVizualizacao.classList.add('visualizacaoGrande');
        msgTitulo.innerHTML = `Pulseira loop esportiva azul-inverno para caixa de ${caixaGrande}`;
    } else {
        imagemVizualizacao.classList.remove('visualizacaoGrande');
        imagemVizualizacao.classList.add('visualizacao');
        msgTitulo.innerHTML = `Pulseira loop esportiva azul-inverno para caixa de ${caixaPequena}`;
    }

    atualizarCor();
}

function atualizarCor() {
    corPulseira = document.querySelector('input[name="opcao-cor"]:checked')
        .id.split('-')[0]; // Corrigido para pegar o índice corretamente

    let corSelecionada = Number(corPulseira);

    switch (corSelecionada) {
        case 0:
            corSelecionada_Text.innerHTML = 'verde-cipreste';
            msgTitulo.innerHTML = `Pulseira loop esportiva verde-cipreste para caixa de ${tamanhoSelecionado === 0 ? caixaPequena : caixaGrande}`;
            imagemVizualizacao.src = `./imagens/opcoes-cores/imagens-verde-cipreste/imagem-${imagemSelecionada}.jpeg`;
            break;

        case 1:
            corSelecionada_Text.innerHTML = 'azul-inverno';
            msgTitulo.innerHTML = `Pulseira loop esportiva azul-inverno para caixa de ${tamanhoSelecionado === 0 ? caixaPequena : caixaGrande}`;
            imagemVizualizacao.src = `./imagens/opcoes-cores/imagens-azul-inverno/imagem-${imagemSelecionada}.jpeg`;
            break;

        case 2:
            corSelecionada_Text.innerHTML = 'meia-noite';
            msgTitulo.innerHTML = `Pulseira loop esportiva meia-noite para caixa de ${tamanhoSelecionado === 0 ? caixaPequena : caixaGrande}`;
            imagemVizualizacao.src = `./imagens/opcoes-cores/imagens-meia-noite/imagem-${imagemSelecionada}.jpeg`;
            break;

        case 3:
            corSelecionada_Text.innerHTML = 'estelar';
            msgTitulo.innerHTML = `Pulseira loop esportiva estelar para caixa de ${tamanhoSelecionado === 0 ? caixaPequena : caixaGrande}`;
            imagemVizualizacao.src = `./imagens/opcoes-cores/imagens-estelar/imagem-${imagemSelecionada}.jpeg`;
            break;

        case 4:
            corSelecionada_Text.innerHTML = 'rosa-claro';
            msgTitulo.innerHTML = `Pulseira loop esportiva rosa-claro para caixa de ${tamanhoSelecionado === 0 ? caixaPequena : caixaGrande}`;
            imagemVizualizacao.src = `./imagens/opcoes-cores/imagens-rosa-claro/imagem-${imagemSelecionada}.jpeg`;
            break;
    }

    //Código para atualizar as miniaturas das imagens. 

       const nomeDasCores = ['verde-cipreste', 'azul-inverno', 'meia-noite', 'estelar', 'rosa-claro'];
       const miniaturas = document.querySelectorAll('#selecionar-imagem label img');      
     
    
       miniaturas.forEach((img, index) => {
        img.src = `./imagens/opcoes-cores/imagens-${nomeDasCores[corSelecionada]}/imagem-${index}.jpeg`
       })


}

window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[name="opcao-imagem"]').forEach(Input => {
        Input.addEventListener('change', SelecionarImagem);
    });

    document.querySelectorAll('input[name="opcao-cor"]').forEach(Input => {
        Input.addEventListener('change', atualizarCor);
    });

    document.querySelectorAll('input[name="opcao-tamanho"]').forEach(Input => {
        Input.addEventListener('change', mudarTamanho);
    });
});










