const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongo;

const createUser = async (overrides = {}) => {
  const payload = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: `ada_${Date.now()}@test.com`,
    phone: '0102030405',
    ...overrides,
  };
  const res = await request(app).post('/api/users').send(payload);
  return res.body;
};

const createGroup = async (adminIds) => {
  const payload = {
    name: 'Test Group',
    type: 'public',
    admins: adminIds,
  };
  const res = await request(app).post('/api/groups').send(payload);
  return res.body;
};

const createEvent = async (organizerIds, overrides = {}) => {
  const payload = {
    name: 'Test Event',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 3600 * 1000).toISOString(),
    location: 'Paris',
    visibility: 'public',
    organizers: organizerIds,
    ...overrides,
  };
  const res = await request(app).post('/api/events').send(payload);
  return res.body;
};

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongo) {
    await mongo.stop();
  }
});

beforeEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

describe('Users', () => {
  it('creates, reads, updates, and deletes a user', async () => {
    const createRes = await request(app).post('/api/users').send({
      firstName: 'Grace',
      lastName: 'Hopper',
      email: 'grace@test.com',
    });
    expect(createRes.status).toBe(201);
    const userId = createRes.body._id;

    const listRes = await request(app).get('/api/users');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBe(1);

    const getRes = await request(app).get(`/api/users/${userId}`);
    expect(getRes.status).toBe(200);

    const updateRes = await request(app).put(`/api/users/${userId}`).send({
      phone: '0600000000',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.phone).toBe('0600000000');

    const deleteRes = await request(app).delete(`/api/users/${userId}`);
    expect(deleteRes.status).toBe(204);
  });
});

describe('Groups', () => {
  it('creates, reads, updates, and deletes a group', async () => {
    const admin = await createUser();
    const createRes = await request(app).post('/api/groups').send({
      name: 'Dev Group',
      type: 'private',
      admins: [admin._id],
    });
    expect(createRes.status).toBe(201);
    const groupId = createRes.body._id;

    const listRes = await request(app).get('/api/groups');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBe(1);

    const getRes = await request(app).get(`/api/groups/${groupId}`);
    expect(getRes.status).toBe(200);

    const updateRes = await request(app).put(`/api/groups/${groupId}`).send({
      description: 'Updated',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.description).toBe('Updated');

    const deleteRes = await request(app).delete(`/api/groups/${groupId}`);
    expect(deleteRes.status).toBe(204);
  });
});

describe('Events', () => {
  it('creates, reads, updates, and deletes an event', async () => {
    const organizer = await createUser();
    const createRes = await request(app).post('/api/events').send({
      name: 'Launch Party',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 7200 * 1000).toISOString(),
      location: 'Lyon',
      visibility: 'public',
      organizers: [organizer._id],
    });
    expect(createRes.status).toBe(201);
    const eventId = createRes.body._id;

    const listRes = await request(app).get('/api/events');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBe(1);

    const getRes = await request(app).get(`/api/events/${eventId}`);
    expect(getRes.status).toBe(200);

    const updateRes = await request(app).put(`/api/events/${eventId}`).send({
      location: 'Marseille',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.location).toBe('Marseille');

    const deleteRes = await request(app).delete(`/api/events/${eventId}`);
    expect(deleteRes.status).toBe(204);
  });
});

describe('Threads and Messages', () => {
  it('creates threads and messages for groups', async () => {
    const user = await createUser();
    const group = await createGroup([user._id]);

    const threadRes = await request(app).post('/api/threads').send({
      groupId: group._id,
      title: 'General',
    });
    expect(threadRes.status).toBe(201);
    const threadId = threadRes.body._id;

    const listThreads = await request(app).get('/api/threads');
    expect(listThreads.status).toBe(200);
    expect(listThreads.body.length).toBe(1);

    const messageRes = await request(app).post('/api/messages').send({
      threadId,
      authorId: user._id,
      content: 'Hello',
    });
    expect(messageRes.status).toBe(201);
    const messageId = messageRes.body._id;

    const listMessages = await request(app).get('/api/messages');
    expect(listMessages.status).toBe(200);
    expect(listMessages.body.length).toBe(1);

    const getMessage = await request(app).get(`/api/messages/${messageId}`);
    expect(getMessage.status).toBe(200);

    const deleteMessage = await request(app).delete(`/api/messages/${messageId}`);
    expect(deleteMessage.status).toBe(204);

    const deleteThread = await request(app).delete(`/api/threads/${threadId}`);
    expect(deleteThread.status).toBe(204);
  });
});

describe('Albums, Photos, Comments', () => {
  it('creates albums, photos, and photo comments', async () => {
    const user = await createUser();
    const event = await createEvent([user._id]);

    const albumRes = await request(app).post('/api/albums').send({
      eventId: event._id,
      title: 'Memories',
    });
    expect(albumRes.status).toBe(201);
    const albumId = albumRes.body._id;

    const photoRes = await request(app).post('/api/photos').send({
      albumId,
      eventId: event._id,
      postedBy: user._id,
      url: 'https://example.com/photo.jpg',
    });
    expect(photoRes.status).toBe(201);
    const photoId = photoRes.body._id;

    const commentRes = await request(app).post('/api/photos/comments').send({
      photoId,
      authorId: user._id,
      content: 'Nice!',
    });
    expect(commentRes.status).toBe(201);

    const listComments = await request(app).get('/api/photos/comments/all');
    expect(listComments.status).toBe(200);
    expect(listComments.body.length).toBe(1);

    const listPhotos = await request(app).get('/api/photos');
    expect(listPhotos.status).toBe(200);
    expect(listPhotos.body.length).toBe(1);

    const deletePhoto = await request(app).delete(`/api/photos/${photoId}`);
    expect(deletePhoto.status).toBe(204);

    const deleteAlbum = await request(app).delete(`/api/albums/${albumId}`);
    expect(deleteAlbum.status).toBe(204);
  });
});

describe('Polls', () => {
  it('creates polls, questions, choices, and responses', async () => {
    const user = await createUser();
    const event = await createEvent([user._id]);

    const pollRes = await request(app).post('/api/polls').send({
      eventId: event._id,
      title: 'Food',
      createdBy: user._id,
    });
    expect(pollRes.status).toBe(201);
    const pollId = pollRes.body._id;

    const questionRes = await request(app).post('/api/polls/questions').send({
      pollId,
      text: 'Pizza?',
    });
    expect(questionRes.status).toBe(201);
    const questionId = questionRes.body._id;

    const choiceRes = await request(app).post('/api/polls/choices').send({
      questionId,
      label: 'Yes',
    });
    expect(choiceRes.status).toBe(201);
    const choiceId = choiceRes.body._id;

    const responseRes = await request(app).post('/api/polls/responses').send({
      questionId,
      participantId: user._id,
      choiceId,
    });
    expect(responseRes.status).toBe(201);

    const listPolls = await request(app).get('/api/polls');
    expect(listPolls.status).toBe(200);
    expect(listPolls.body.length).toBe(1);
  });
});

describe('Tickets', () => {
  it('creates ticket types and purchases', async () => {
    const organizer = await createUser();
    const event = await createEvent([organizer._id], { ticketingEnabled: true });

    const typeRes = await request(app).post('/api/tickets/types').send({
      eventId: event._id,
      name: 'VIP',
      price: 99,
      quantity: 10,
    });
    expect(typeRes.status).toBe(201);

    const purchaseRes = await request(app).post('/api/tickets/purchases').send({
      ticketTypeId: typeRes.body._id,
      eventId: event._id,
      buyerFirstName: 'Jean',
      buyerLastName: 'Dupont',
      buyerEmail: 'jean@test.com',
      buyerAddress: '1 rue de Paris',
      purchasedAt: new Date().toISOString(),
    });
    expect(purchaseRes.status).toBe(201);

    const listTypes = await request(app).get('/api/tickets/types');
    expect(listTypes.status).toBe(200);
    expect(listTypes.body.length).toBe(1);

    const listPurchases = await request(app).get('/api/tickets/purchases');
    expect(listPurchases.status).toBe(200);
    expect(listPurchases.body.length).toBe(1);
  });
});

describe('Shopping list', () => {
  it('creates shopping items', async () => {
    const user = await createUser();
    const event = await createEvent([user._id], { shoppingListEnabled: true });

    const itemRes = await request(app).post('/api/shopping-items').send({
      eventId: event._id,
      userId: user._id,
      name: 'Chips',
      quantity: 2,
      arrivalTime: new Date().toISOString(),
    });
    expect(itemRes.status).toBe(201);

    const listRes = await request(app).get('/api/shopping-items');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBe(1);
  });
});

describe('Carpool', () => {
  it('creates carpool rides', async () => {
    const user = await createUser();
    const event = await createEvent([user._id], { carpoolEnabled: true });

    const rideRes = await request(app).post('/api/carpool-rides').send({
      eventId: event._id,
      driverId: user._id,
      departurePlace: 'Nice',
      departureTime: new Date().toISOString(),
      price: 5,
      availableSeats: 3,
      maxDetourMinutes: 30,
    });
    expect(rideRes.status).toBe(201);

    const listRes = await request(app).get('/api/carpool-rides');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBe(1);
  });
});
