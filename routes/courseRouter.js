const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

router.post('/', async (req, res) => {
    res.send(await Course.create(req.body));
});

router.get('/', async (req, res) => {
    res.send(await Course.find());
});

router.get('/:id', async (req, res) => {
    res.send(await Course.findById(req.params.id));
});

router.put('/:id', async (req, res) => {
    res.send(await Course.updateOne({ _id: req.params.id }, req.body));
});

router.delete('/:id', async (req, res) => {
    res.send(await Course.deleteOne({ _id: req.params.id }));
});

module.exports = router;