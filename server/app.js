const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const hbsHelpers = require('./helpers/hbsHelpers');

const app = express();

app.engine(
  'hbs',
  exphbs.engine({
    extname: 'hbs',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: hbsHelpers
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
module.exports = app;
