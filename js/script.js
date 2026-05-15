function executarFiltro(alvo) {
var todosOsCards = document.querySelectorAll('.bloco-item');
todosOsCards.forEach(function(elemento) {

    if (alvo === 'total') {
        elemento.classList.remove('fora-de-foco');
    }else if (alvo === 'racoes' && elemento.classList.contains('racoes')) {
        elemento.classList.remove('fora-de-foco');
    }else if (alvo === 'acessorio' && elemento.classList.contains('acessorio')) {
        elemento.classList.remove('fora-de-foco');
    }else if (alvo === 'remedios' && elemento.classList.contains('remedios')) {
        elemento.classList.remove('fora-de-foco');
    }else {
        elemento.classList.add('fora-de-foco');
    }
  });
}