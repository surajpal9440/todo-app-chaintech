const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const Task = require('../models/Task');

require('dotenv').config();

describe('Task API Endpoints', () => {
  beforeAll(async () => {
    if (!mongoose.connection.readyState) {
      await mongoose.connect(process.env.MONGODB_URI);
    }
  });

  afterAll(async () => {
    await Task.deleteMany({}); // Clean up test db
    await mongoose.connection.close();
  });

  let createdTaskId;

  it('should create a new task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Test Integration Task',
        description: 'Testing the API',
        category: 'Work'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('title', 'Test Integration Task');
    createdTaskId = res.body._id;
  });

  it('should fetch all tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should mark task as completed', async () => {
    const res = await request(app).put(`/api/tasks/${createdTaskId}/complete`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.completed).toEqual(true);
  });

  it('should prevent marking a completed task as complete again', async () => {
    const res = await request(app).put(`/api/tasks/${createdTaskId}/complete`);
    expect(res.statusCode).toEqual(400);
    expect(res.body.message).toEqual('Task is already marked as completed');
  });

  it('should delete the task', async () => {
    const res = await request(app).delete(`/api/tasks/${createdTaskId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual('Task deleted successfully');
  });
});
