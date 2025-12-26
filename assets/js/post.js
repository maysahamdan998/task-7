const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function loadPostDetails() {
  const postResponse = await fetch(`https://dummyjson.com/posts/${id}`);
  const post = await postResponse.json();

  const usersResponse = await fetch('https://dummyjson.com/users?limit=208');
  const usersData = await usersResponse.json();

  const user = usersData.users.find(u => u.id == post.userId);
  const userName = user ? user.firstName + " " + user.lastName : 'Unknown';

  const commentsResponse = await fetch(`https://dummyjson.com/posts/${id}/comments`);
  const commentsData = await commentsResponse.json();
  const comments = commentsData.comments;

  let commentsHTML = '';
  comments.forEach(c => {
    commentsHTML += `<p>${c.body}</p>`;
  });

  document.getElementById('postDetails').innerHTML = `
    <h2>${post.title}</h2>
    <p>${post.body}</p>
    <p><strong>Likes:</strong> ${post.reactions.likes}</p>
    <p><strong>Tags:</strong> ${post.tags.join(', ')}</p>
    <p><strong>userName:</strong> ${userName}</p>
    <h3>Comments:</h3>
    ${commentsHTML}
    <button onclick="window.location.href='edit-post.html?id=${post.id}'" class="editBtn">Edit Post</button>
    <button id="deleteBtn" class="deleteBtn"  onclick="deletePost(${post.id})">Delete Post</button>
  `;


/*delete post by id */
async function deletePost(id) {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`,{
        method: "DELETE"
    })
    .then(res => res.json())
    .then(res => {
      console.log(res)
      window.location.href = 'posts.html';

      })
    .catch(err => console.log(err))
}
}

loadPostDetails();