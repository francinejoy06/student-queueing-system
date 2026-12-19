const request = require('supertest');
const app = require('../../app');

// Returns a supertest agent that is already logged in.
// The agent keeps the session cookie for later requests.
async function loginAs(email, password = 'test-password') {
  const agent = request.agent(app);
  const res = await agent.post('/login').type('form').send({ email, password });
  if (res.status !== 302) {
    throw new Error('Login failed for ' + email + ' (status ' + res.status + ')');
  }
  return agent;
}

module.exports = { loginAs };