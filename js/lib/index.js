const tabela = document.querySelector('.table tbody');

const campos = [
    document.querySelector('#data'),
    document.querySelector('#quantidade') ,
    document.querySelector('#valor')
];

console.log(campos);

document.querySelector('.form').addEventListener('submit', function(event) {

    event.preventDefault();
    
    const tr = document.createElement('tr');
    campos.forEach(function(campo) {
        const td = document.createElement('td');
        td.textContent = campo.value;
        tr.appendChild(td);
    });

    const tdVolume = document.createElement('td');
    tdVolume.textContent = campos[1].value * campos[2].value;
    tr.appendChild(tdVolume);

    tabela.appendChild(tr);
    
    campos[0].value = '';
    campos[1].value = 1;
    campos[2].value = '0.0';

    campos[0].focus();


});