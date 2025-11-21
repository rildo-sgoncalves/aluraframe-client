class ListaNegociacoes {
    constructor() {
        this._negociacoes = [];
    }

    adiciona(negociacao) {
        this._negociacoes.push(negociacao);
    }

    get negociacoes() {
        // retorna uma nova lista inicialmente vazia mas concatenada com o nosso array negociacoes;
        // é uma forma de devolver uma cópia da minha lista para que se houver alterações nela, não impacte minha lista real.
        return [].concat(this._negociacoes);
        
    }
}