const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users', require('./routes/user.routes'));
app.use('/events', require('./routes/event.routes'));


app.listen(3001, () => {
  console.log('Servidor rodando');
});
