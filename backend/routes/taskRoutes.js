const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  markTaskCompleted,
  deleteTask
} = require('../controllers/taskController');

router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .put(updateTask)
  .delete(deleteTask);

router.route('/:id/complete')
  .put(markTaskCompleted);

module.exports = router;
