const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const resultsDiv = document.querySelector('.results');
const limits = 24;

const apiKey = 'AIzaSyBUZ5Z6Tx_Yeffgi9Jdd_elJ7gOcR8hPtY';

let currentQuery = '';
let nextPos = null;
let isLoading = false;

async function fetchGIFs(append = false) {
  if (!currentQuery || isLoading) return;
  isLoading = true;

  let url = `https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(
    currentQuery
  )}&key=${apiKey}&limit=${limits}&contentfilter=high`;
  if (nextPos) url += `&pos=${nextPos}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!append) resultsDiv.innerHTML = '';

    data.results.forEach((gif) => {
      const img = document.createElement('img');
      img.src = gif.media_formats.tinygif.url;
      img.alt = currentQuery;
      img.loading = 'lazy';
      img.style.width = '200px';
      img.style.height = 'auto';
      resultsDiv.appendChild(img);
    });

    nextPos = data.next || null;
    isLoading = false;
  } catch (err) {
    console.error(err);
    isLoading = false;
  }
}

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  currentQuery = searchInput.value.trim();
  if (!currentQuery) return;
  resultsDiv.innerHTML = '';
  nextPos = null;
  fetchGIFs();
});

window.addEventListener('scroll', () => {
  if (
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 150 &&
    nextPos
  ) {
    fetchGIFs(true);
  }
});
