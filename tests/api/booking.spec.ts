import { expect, test } from "playwright/test";

test.describe('Booking API', () => {
    let token: string;

    test.beforeAll(async ({ request }) => {
        const res = await request.post('/auth', {
            data: { username: 'admin', password: 'password123' },
        });
        const body = await res.json();
        token = body.token;
        expect(typeof token).toBe('string');
    });

    test('Get all the bookings list', async ({ request }) => {
        const res = await request.get('/booking')
        const body = await res.json();
        console.log(body)
        expect(res.status()).toBe(200);
    })


    test('Get a specific booking based upon the booking id provided', async ({ request }) => {
        const res = await request.get('/booking');
        const body = await res.json();
        const bookingId = body[0].bookingid
        expect(res.status()).toBe(200);

        const res2 = await request.get(`/booking/${bookingId}`);
        expect(res2.status()).toBe(200);
    })

    test('Creates a new booking in the API', async ({ request }) => {
        const res = await request.post('/booking', {
            data: {
                "firstname": "Test",
                "lastname": "User",
                "totalprice": 75,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2025-10-01",
                    "checkout": "2025-10-03"
                },
                "additionalneeds": "Breakfast"
            }
        });
        const body = await res.json();
        expect(typeof body.bookingid).toBe('number')
        expect(res.status()).toBe(200);
    })

    test('Updates a current booking', async ({ request }) => {
        //First need to create new booking
        const res = await request.post('/booking', {
            data: {
                "firstname": "Test",
                "lastname": "User",
                "totalprice": 75,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2025-11-01",
                    "checkout": "2025-11-03"
                },
                "additionalneeds": "Breakfast"
            }
        });
        const body = await res.json();
        const bookingid = body.bookingid
        expect(res.status()).toBe(200);


        //For update changed checkin date and additional needs
        const res2 = await request.put(`/booking/${bookingid}`, {
            headers: {
                Cookie: `token=${token}`,
            },

            data: {
                "firstname": "Test",
                "lastname": "User",
                "totalprice": 75,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2025-11-02",
                    "checkout": "2025-11-03"
                },
                "additionalneeds": "For breakfast only coffee"
            }
        });
        expect(res2.status()).toBe(200);
    })


    test('Updates a current booking with a partial payload', async ({ request }) => {
        //First need to create new booking
        const res = await request.post('/booking', {
            data: {
                "firstname": "Test",
                "lastname": "User",
                "totalprice": 75,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2025-11-01",
                    "checkout": "2025-11-03"
                },
                "additionalneeds": "Breakfast"
            }
        });
        const body = await res.json();
        const bookingid = body.bookingid
        expect(res.status()).toBe(200);


        //For update changed checkin date and additional needs
        const res2 = await request.patch(`/booking/${bookingid}`, {
            headers: {
                Cookie: `token=${token}`,
            },
            data: {
                "firstname": "Test",
                "lastname": "Mary",
            }
        });
        expect(res2.status()).toBe(200);
    })

    test('Deletes a booking from the API', async ({ request }) => {
        //First need to create new booking
        const res = await request.post('/booking', {
            data: {
                "firstname": "Test",
                "lastname": "User",
                "totalprice": 75,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2025-11-01",
                    "checkout": "2025-11-03"
                },
                "additionalneeds": "Breakfast"
            }
        });
        const body = await res.json();
        const bookingid = body.bookingid
        expect(res.status()).toBe(200);


        //For update changed checkin date and additional needs
        const res2 = await request.delete(`/booking/${bookingid}`, {
            headers: {
                Cookie: `token=${token}`
            },
        });
        expect(res2.status()).toBe(201);
    })

})





