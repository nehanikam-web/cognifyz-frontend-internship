// Task 5: fetch data from a public API and show it on the page
const API = 'https://jsonplaceholder.typicode.com';
const postsBox = document.getElementById('posts');
const statusBox = document.getElementById('status');
let allPosts = [];
let users = {};

async function loadData() {
  try {
    // two requests at the same time: posts and users
    const [postsRes, usersRes] = await Promise.all([
      fetch(API + '/posts?_limit=12'),
      fetch(API + '/users')
    ]);
    if (!postsRes.ok || !usersRes.ok) throw new Error('Server error');
    allPosts = await postsRes.json();                      // parse JSON
    (await usersRes.json()).forEach(u => users[u.id] = u.name);
    statusBox.textContent = allPosts.length + ' posts loaded';
    render(allPosts);
  } catch (err) {
    statusBox.textContent = 'Could not load data. Check your internet and refresh.';
    statusBox.classList.add('error');
  }
}

function render(list) {
  postsBox.innerHTML = '';                                 // clear old cards
  list.forEach(post => {
    const card = document.createElement('article');        // build the DOM elements
    card.className = 'card';
    const title = document.createElement('h3');
    title.textContent = post.title;
    const body = document.createElement('p');
    body.textContent = post.body;
    const author = document.createElement('small');
    author.textContent = 'By ' + (users[post.userId] || 'Unknown');
    card.append(title, body, author);
    postsBox.appendChild(card);
  });
}

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  const filtered = allPosts.filter(p => p.title.toLowerCase().includes(q));
  statusBox.textContent = filtered.length + ' posts found';
  render(filtered);
});

loadData();
