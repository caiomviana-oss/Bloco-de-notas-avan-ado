const notaPermanente = document.querySelector('#nota-permanente');
const notaRascunho = document.querySelector('#nota-rascunho');
const contador = document.querySelector('#contador');

const btnLimparPermanente = document.querySelector('#limpar-permanente');
const btnLimparRascunho = document.querySelector('#limpar-rascunho');
const btnExportarTXT = document.querySelector('#exportar-txt');

// ----- ANOTAÇÃO PERMANENTE (LocalStorage) -----
notaPermanente.value = localStorage.getItem('notaPermanente') || '';
contador.textContent = "Caracteres: " + notaPermanente.value.length;

notaPermanente.addEventListener('input', () => {
    localStorage.setItem('notaPermanente', notaPermanente.value);
    contador.textContent = "Caracteres: " + notaPermanente.value.length;
});

btnLimparPermanente.addEventListener('click', () => {
    localStorage.removeItem('notaPermanente');
    notaPermanente.value = '';
    contador.textContent = "Caracteres: 0";
});

// ----- RASCUNHO TEMPORÁRIO (SessionStorage) -----
notaRascunho.value = sessionStorage.getItem('notaRascunho') || '';

notaRascunho.addEventListener('input', () => {
    sessionStorage.setItem('notaRascunho', notaRascunho.value);
});

btnLimparRascunho.addEventListener('click', () => {
    sessionStorage.removeItem('notaRascunho');
    notaRascunho.value = '';
});

// ----- EXPORTAR ANOTAÇÃO PERMANENTE EM TXT -----
btnExportarTXT.addEventListener('click', () => {
    const texto = notaPermanente.value.trim();
    if (!texto) {
        alert("Não há nada para exportar!");
        return;
    }

    const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "anotacao_permanente.txt";
    a.click();

    URL.revokeObjectURL(url);
});