const express = require("express")
const mongo = require("mongoose");
const Article = require("./models/Articale");
const Articale = require("./models/Articale");
const app = express()
const port = 3000
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
mongo.connect("mongodb+srv://bouhnif:bouhnif123.@cluster0.q78t6qo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
  console.log("Connected to MongoDB");
})

.catch((err) => {
  console.error("MongoDB connection error:", err);
});
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
} );

app.get("/", async (req, res) => {
    const articles = await Article.find();
    res.render("index.ejs", { articles:articles });
});
app.get("/article/:articleid", async (req, res) => {
    const article = await Article.findById(req.params.articleid);
    res.render("article.ejs", { article:article });
});
app.get("/new", (req, res) => {
  res.render('new.ejs');
});
app.post('/articles', async (req, res) => {
  console.log(req.body);
  await Article.create({ title: req.body.title, content: req.body.content, author: "bouhnif youness" });
  res.redirect('/');
});
app.post("/del/:id", async (req,res) => {
  await Article.findByIdAndDelete(req.params.id);
    res.redirect("/");
});
app.get("/article/edit/:id", async (req, res) => {
  const article = await Article.findById(req.params.id);
  res.render("edit.ejs", { article: article });
});
app.post("/article/edit/:id", async (req, res) => {
  const article = await Article.findById(req.params.id);
  article.title = req.body.title;
  article.content = req.body.content;
  await article.save();
  res.redirect("/");
});