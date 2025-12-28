// script.js - paste this whole file into script.js (no <script> tags)

// POSTS DATA
const posts = [
  {
    id: 1,
    title: "Modern UI Design Principles",
    category: "design",
    image: "https://images.unsplash.com/photo-1559027615-ce3a9f5047ca",
    content: "Learn how to design like a pro using spacing, contrast, alignment..."
  },
  {
    id: 2,
    title: "AI Tools You Should Use in 2025",
    category: "tech",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    content: "Artificial Intelligence is everywhere—here are the top tools..."
  },
  {
    id: 3,
    title: "Daily Fitness Tips for Beginners",
    category: "health",
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    content: "Start your fitness journey with these simple steps..."
  }
];

// Wait for DOM so elements exist
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('postContainer'); // from index.html
  const catBtns = document.querySelectorAll('.cat-btn');      // category buttons
  const darkToggle = document.getElementById('darkToggle');  // dark mode button

  // Render posts (optionally filtered)
  function loadPosts(filter = 'all') {
    if (!container) return;
    container.innerHTML = '';
    posts
      .filter(p => filter === 'all' || p.category === filter)
      .forEach(post => {
        const html = `
          <div class="post">
            <img src="${post.image}" alt="${escapeHtml(post.title)}" />
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.content)}</p>
            <a href="post${post.id}.html" class="read-btn">Read More</a>
          </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
      });
  }

  // simple HTML escape to avoid accidental markup errors
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // initial render
  loadPosts();

  // category buttons
  if (catBtns.length) {
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat || 'all';
        loadPosts(cat);
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // dark mode toggle (adds 'dark' class to <body>)
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
    });
  }
});
