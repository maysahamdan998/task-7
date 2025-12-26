const container = document.getElementById('postsContainer');

async function fetchPosts() {
  const res = await fetch('https://dummyjson.com/posts');
  const data = await res.json();
  return data.posts;
}

async function fetchUsers() {
  const res = await fetch('https://dummyjson.com/users?limit=208');
  const data = await res.json();
  return data.users;
}

async function displayPosts() {
  const posts = await fetchPosts();
  const users = await fetchUsers();

  console.log(posts);
  container.innerHTML = '';

  posts.forEach(post => {
    const user = users.find(u => u.id == post.userId);
    const userName = user ? user.firstName + " " + user.lastName : 'Unknown';
    const excerpt = post.body.length > 100 ? post.body.substring(0, 100) + '...' : post.body;

    container.innerHTML += `
      <div class="card">
        <h3>${post.title}</h3>
        <p>${excerpt}</p>
        <p><strong>Likes:</strong> ${post.reactions.likes}</p>
        <p><strong>userName:</strong> ${userName}</p>
        <button class="view-details" onclick="window.location.href='post.html?id=${post.id}'">View Details</button>
      </div>
    `;
  });
}

displayPosts();