document.addEventListener('DOMContentLoaded', () => {
    const inputCep = document.getElementById('cep');
    const btnBuscar = document.getElementById('buscar');
    const mensagem = document.getElementById('mensagem');
    const resultadoEl = document.getElementById('resultado');
    const resCep = document.getElementById('res-cep');
    const resLogradouro = document.getElementById('res-logradouro');
    const resBairro = document.getElementById('res-bairro');
    const resCidade = document.getElementById('res-cidade');
    const resComplemento = document.getElementById('res-complemento');

    function limparResultado(){
        resultadoEl.style.display = 'none';
        resCep.textContent = '';
        resLogradouro.textContent = '';
        resBairro.textContent = '';
        resCidade.textContent = '';
        resComplemento.textContent = '';
    }
    
    function obterCepValido(valor){
        if(!valor) return null;
        const somenteNums = (valor || '').replace(/\D/g, '');
        return somenteNums.length === 8 ? somenteNums : null;
    }

    async function buscarCep(cep) {
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        try{
            const resp = await fetch(url);
            if(!resp.ok) throw new Error('Erro na requisição: ' + resp.status);
            const data = await resp.json();
            if (data.erro) {
                throw new Error('CEP não encontrado.');
            }
            return data;
        } catch(err){
            throw err;
        }
    }
    
    btnBuscar.addEventListener('click', async () => {
        limparResultado();
        
        const cepVal = obterCepValido(inputCep.value);
        if (!cepVal) {
            mensagem.textContent = 'Informe um CEP válido de 8 dígitos.';
            mensagem.className = 'error';
            return;
        }

        btnBuscar.disabled = true;
        btnBuscar.textContent = 'Buscando...';
        mensagem.textContent = '';

        try{
            const endereco = await buscarCep(cepVal);
            resCep.textContent = endereco.cep || cepVal;
            resLogradouro.textContent = endereco.logradouro || '—';
            resBairro.textContent = endereco.bairro || '—';
            resCidade.textContent = `${endereco.localidade|| '—'} / ${endereco.uf || '—'}`;
            resComplemento.textContent = endereco.complemento || '—';
            resultadoEl.style.display = 'block';
        } catch (err) {
            mensagem.textContent ='Erro: ' + (err.message || err);
            mensagem.className = 'error';
        } finally {
            btnBuscar.disabled = false;
            btnBuscar.textContent = 'Buscar';
        }
    });
    const btnLimpar = document.getElementById('limpar');
    function limparFormulario(){
        const inputCep = document.getElementById('cep');
        inputCep.value = '';
        mensagem.textContent = '';
        mensagem.className = '';
        resultadoEl.style.display = 'none';
        resCep.textContent = '';
        resLogradouro.textContent = '';
        resBairro.textContent = '';
        resCidade.textContent = '';
        resComplemento.textContent = '';
        inputCep.focus();
    }
    btnLimpar.addEventListener('click', limparFormulario);
    inputCep.addEventListener('keydown', (e) =>{
        if (e.key === 'Enter') {
            e.preventDefault();
            btnBuscar.click();
        }
    });
    inputCep.addEventListener('input', () => {
        inputCep.value = (inputCep.value || '').replace(/\D/g, '').slice(0,8);
    });

});