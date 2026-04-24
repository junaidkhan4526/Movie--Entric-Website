document.getElementById('searchBar').addEventListener('input', function() {
    var input = this.value.toLowerCase();
    var cards = document.getElementsByClassName('card');
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var title = card.getElementsByTagName('h2')[0].innerText.toLowerCase();
        if (title.indexOf(input) > -1 || input === '') {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    }
});