const express = require('express');
const { v4: uuid } = require('uuid');
const { users } = require('../database');

const router = express.Router();

router.post('/', (req, res) => {
  const user = {
    id: uuid(),
    name: req.body.name,
    email: req.body.email
  };

  users.push(user);
  res.status(201).json(user);
});

router.get('/', (req, res) => {
  res.json(users);
});

const { events, subscriptions } = require('../database');

router.get('/:id/metrics', (req, res) => {
  const userId = req.params.id;

  const userEvents = events.filter(e => e.userId === userId);

  const totalEvents = userEvents.length;

  let totalSubscribers = 0;
  let mostSubscribedEvent = null;
  let maxSubs = 0;

  userEvents.forEach(event => {
    const count = subscriptions.filter(s => s.eventId === event.id).length;
    totalSubscribers += count;

    if (count > maxSubs) {
      maxSubs = count;
      mostSubscribedEvent = event;
    }
  });

  res.json({
    totalEvents,
    totalSubscribers,
    mostSubscribedEvent
  });
});

module.exports = router;