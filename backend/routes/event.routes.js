const express = require('express');
const { v4: uuid } = require('uuid');
const { events } = require('../database');

const router = express.Router();
router.post('/', (req, res) => {
  const event = {
    id: uuid(),
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    local: req.body.local,
    type: req.body.type,
    userId: req.body.userId
  };

  events.push(event);
  res.status(201).json(event);
});
router.get('/', (req, res) => {
  res.json(events);
});

router.get('/:id', (req, res) => {
  const event = events.find(e => e.id === req.params.id);

  if (!event) {
    return res.status(404).json({ message: 'Evento não encontrado' });
  }

  res.json(event);
});

router.put('/:id', (req, res) => {
  const event = events.find(e => e.id === req.params.id);

  if (!event) {
    return res.status(404).json({ message: 'Evento não encontrado' });
  }

  if (event.userId !== req.body.userId) {
    return res.status(403).json({ message: 'Você não pode editar este evento' });
  }

  event.title = req.body.title;
  event.description = req.body.description;
  event.date = req.body.date;
  event.local = req.body.local;
  event.type = req.body.type;

  res.json(event);
});
router.delete('/:id', (req, res) => {
  const index = events.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Evento não encontrado' });
  }

  if (events[index].userId !== req.body.userId) {
    return res.status(403).json({ message: 'Você não pode apagar este evento' });
  }

  events.splice(index, 1);
  res.status(204).send();
});

const { subscriptions } = require('../database');

router.post('/:id/subscribe', (req, res) => {
  const event = events.find(e => e.id === req.params.id);

  if (!event) {
    return res.status(404).json({ message: 'Evento não encontrado' });
  }

  const alreadySubscribed = subscriptions.find(
    s => s.userId === req.body.userId && s.eventId === req.params.id
  );

  if (alreadySubscribed) {
    return res.status(400).json({ message: 'Usuário já inscrito' });
  }

  subscriptions.push({
    userId: req.body.userId,
    eventId: req.params.id
  });

  res.status(201).json({ message: 'Inscrição realizada com sucesso' });
});

module.exports = router;
