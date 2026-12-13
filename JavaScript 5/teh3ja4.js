
const form = document.querySelector('form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const searchWord = input.value;

    fetch(`https://api.tvmaze.com/search/shows?q=${searchWord}`)
        .then(response => response.json())
        .then(data => {
            
            console.log(data);

            results.innerHTML = '';

            for (let tvShow of data) {

                const article = document.createElement('article');

                const name = document.createElement('h2');
                name.innerText = tvShow.show.name;

                const link = document.createElement('a');
                link.href = tvShow.show.url;
                link.target = '_blank';
                link.innerText = 'Lisätietoja';

                const image = document.createElement('img');
                image.src = tvShow.show.image?.medium;
                image.alt = tvShow.show.name;

                const summary = document.createElement('div');
                summary.innerHTML = tvShow.show.summary;

                article.appendChild(name);
                article.appendChild(link);
                article.appendChild(image);
                article.appendChild(summary);

                results.appendChild(article);
            }
        });
});
