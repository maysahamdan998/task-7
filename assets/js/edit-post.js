const params = new URLSearchParams(window.location.search);
const id = params.get('id');

fetch(`https://dummyjson.com/posts/${id}`)
  .then(res => res.json())
  .then(post => {
    document.getElementById('title').value = post.title;
    document.getElementById('body').value = post.body;
  })
  .catch(err => console.log(err));

  
document.getElementById('editPostForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const newTitle = document.getElementById('title').value;
  const newBody = document.getElementById('body').value;

  fetch(`https://dummyjson.com/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: newTitle, body: newBody }),
  })
  .then(res => res.json())
  .then(res => {
    console.log(res);
    window.location.href = `post.html?id=${id}`;
  })
  .catch(err => console.log(err));
});