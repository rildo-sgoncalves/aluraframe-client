class NegociacoesView extends View {
    
    constructor(elemento) {
        super(elemento);
    }

    _template(model) {
        return `
        <table class="table table-hover table-bordered">
            <thead>
                <tr>
                    <th>DATA</th>
                    <th>QUANTIDADE</th>
                    <th>VALOR</th>
                    <th>VOLUME</th>
                </tr>
            </thead>
            <tbody> ${model.map(item => `
                <tr>
                    <td>${DateHelper.dataParaTexto(item.data)}</th>
                    <td>${item.quantidade}</th>
                    <td>${item.valor}</th>
                    <td>${item.obtemVolume()}</th>
                </tr> `).join('')}
            </tbody>                

            <tfoot>
                <td colspan="3"></td>
                <td>${
                //     (function(){
                //         let total = 0;
                //         negociacoes.forEach(item => total+=item.obtemVolume());
                //         return total;
                //     })()
                // ---------------------------------------------------------------
                // negociacoes.reduce(function(total, item) {
                //     return total + item.obtemVolume();
                // }, 0.0)
                //----------------------------------------------------------------
                    model.reduce((total, item) => total + item.obtemVolume(), 0.0)
                }                    
                </td>
            </tfoot>

        </table>
        `;
    }

}