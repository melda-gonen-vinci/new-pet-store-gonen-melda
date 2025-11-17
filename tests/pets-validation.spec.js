import request from "supertest";
import app from "../src/app.js";
import test from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../src/store/memory.js';

// keep a snapshot of initial DB so tests are isolated
const initialPets = db.pets.slice();

test.beforeEach(() => {
  db.pets = initialPets.slice();
});

test("POST /pets accepts valid string name and tag", async (t) => {
  const res = await request(app)
    .post('/pets')
    .send({ name: 'Buddy', tag: 'dog' });
  assert.equal(res.status, 201);
  assert.ok(res.body.id, 'response should contain id');
});

test("POST /pets rejects when 'name' is an object", async (t) => {
  const res = await request(app)
    .post('/pets')
    .send({ name: { fr: 'Médor' }, tag: 'chien' });
  assert.equal(res.status, 400);
});

test("POST /pets rejects when 'tag' is an object", async (t) => {
  const res = await request(app)
    .post('/pets')
    .send({ name: 'Médor', tag: { type: 'chien' } });
  assert.equal(res.status, 400);
});

test("POST /pets rejects when 'name' is missing", async (t) => {
  const res = await request(app)
    .post('/pets')
    .send({ tag: 'dog' });
  assert.equal(res.status, 400);
});

test("POST /pets rejects when 'tag' is missing", async (t) => {
  const res = await request(app)
    .post('/pets')
    .send({ name: 'Buddy' });
  assert.equal(res.status, 400);
});
