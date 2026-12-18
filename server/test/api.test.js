import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('health endpoint reports API status',async()=>{
  const response=await request(app).get('/api/health').expect(200);
  assert.equal(response.body.ok,true);
  assert.equal(response.body.status,'ok');
});
test('projects endpoint returns all six published client case studies in demo mode',async()=>{
  const response=await request(app).get('/api/projects').expect(200);
  assert.equal(response.body.projects.length,6);
  assert.equal(response.body.projects[4].slug,'rewa-ac');
  assert.equal(response.body.projects[4].result,'5,879 Instagram followers');
  assert.equal(response.body.projects[0].slug,'dheeraj-jewellers');
});
test('contact endpoint validates required fields',async()=>{
  const response=await request(app).post('/api/contact').send({name:'A'}).expect(400);
  assert.equal(response.body.ok,false);
  assert.ok(Array.isArray(response.body.errors));
});
