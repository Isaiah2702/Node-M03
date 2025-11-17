// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- DUMMY "DATABASE" (in-memory) ----------
let blogs = [
  { _id: '1', title: 'First blog', snippet: 'Lorem ipsum dolor sit amet.', body: 'Full content of the first blog.' },
  { _id: '2', title: 'Second blog', snippet: 'More placeholder content here.', body: 'Full content of the second blog.' }
];
// --------------------------------------------------

// view engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));  // handles form POSTs

// ---------- ROUTES ----------

// redirect home → /blogs
app.get('/', (req, res) => {
  res.redirect('/blogs');
});

// ALL BLOGS (index.ejs)
app.get('/blogs', (req, res) => {
  res.render('index', { title: 'All Blogs', blogs });
});

// ABOUT PAGE (about.ejs)
app.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

// NEW BLOG FORM (create.ejs)
app.get('/blogs/create', (req, res) => {
  res.render('create', { title: 'Create a new Blog' });
});

// CREATE BLOG (form POST → POST /blogs)
app.post('/blogs', (req, res) => {
  const { title, snippet, body } = req.body;

  const newBlog = {
    _id: Date.now().toString(),   // simple unique ID
    title,
    snippet,
    body
  };

  blogs.push(newBlog);
  console.log('New blog created:', newBlog);

  res.redirect('/blogs');
});

// BLOG DETAILS (details.ejs)
app.get('/blogs/:id', (req, res) => {
  const id = req.params.id;
  const blog = blogs.find(b => b._id === id);

  if (!blog) {
    return res.status(404).render('404', { title: '404' });
  }

  res.render('details', { title: blog.title, blog });
});

// DELETE BLOG (trashcan → DELETE /blogs/:id)
app.delete('/blogs/:id', (req, res) => {
  const id = req.params.id;

  blogs = blogs.filter(b => b._id !== id);
  console.log('Blog deleted:', id);

  res.json({ redirect: '/blogs' });
});

// 404 PAGE (must be last)
app.use((req, res) => {
  res.status(404).render('404', { title: '404' });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`listening for requests on port ${PORT}`);
});
