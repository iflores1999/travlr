const express = require('express');
const path = require('path');
const hbs = require('hbs');

require('./db/connection');

const app = express();

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server/views'));

hbs.registerPartials(path.join(__dirname, 'app_server/views/partials'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./app_server/routes/index'));
app.use('/api', require('./app_server/routes/api'));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});