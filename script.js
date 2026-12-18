// Trending posters - using picsum images
const trending = [11,12,13,14,15,16,17,18];
const top10 = [21,22,23,24,25,26,27,28];

function loadRow(id, list) {
  const row = document.getElementById(id);
  list.forEach(n => {
    const img = document.createElement('img');
    img.src = `https://picsum.photos/300/450?random=${n}`;
    img.alt = 'Movie Poster';
    img.onclick = () => alert('This is UI Clone - Trailer will play here in real Netflix');
    row.appendChild(img);
  });
}
loadRow('trendingRow', trending);
loadRow('top10Row', top10);

function getStarted() {
  const email = document.getElementById('email').value;
  const msg = document.getElementById('msg');
  if(email.includes('@')) {
    msg.textContent = 'Welcome! Account created for ' + email;
    msg.style.color = 'lightgreen';
  } else {
    msg.textContent = 'Please enter a valid email address';
    msg.style.color = 'red';
  }
}

function toggleFaq(btn) {
  const ans = btn.nextElementSibling;
  const isOpen = ans.style.display === 'block';
  document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
  ans.style.display = isOpen ? 'none' : 'block';
}