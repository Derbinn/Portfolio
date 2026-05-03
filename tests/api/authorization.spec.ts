import { expect, test } from '@playwright/test';

test('Login', async ({ request }) => {
    const res = await request.post('/auth', {
        data: {
            'username': 'admin',
            'password': 'password123'
        },
    });
    const body = await res.json()
    expect(res.status()).toBe(200);
    expect(body).toHaveProperty('token')
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
});

test('Login wrong password returns no token', async ({ request }) => {
    const res = await request.post('/auth', {
        data: { username: 'admin', password: 'wrongpassword' },
    });
    const body = await res.json();

    expect(res.status()).toBe(200); // API showed 200 even if it is error
    expect(body).not.toHaveProperty('token');
    expect(body.reason).toBe('Bad credentials');
});

test('Login wrong username returns no token', async ({ request }) => {
    const res = await request.post('/auth', {
        data: { username: 'nonexistent', password: 'password123' },
    });
    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body).not.toHaveProperty('token');
    expect(body.reason).toBe('Bad credentials');
});

test('POST /auth — empty credentials return no token', async ({ request }) => {
    const res = await request.post('/auth', {
        data: { username: '', password: '' },
    });
    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body).not.toHaveProperty('token');
});