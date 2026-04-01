import { APIRequestContext, expect } from '@playwright/test';

export async function createBooking(request: APIRequestContext, payload: any) {
    const response = await request.post('/booking', {
        data: payload
    });

    expect(response.ok()).toBeTruthy();
    return response.json();
}

export async function deleteBooking(request: APIRequestContext, id: number, token: string) {
    const response = await request.delete(`/booking/${id}`, {
        headers: {
            Cookie: `token=${token}`
        }
    });

    expect(response.status()).toBe(201);
}

export async function getBooking(request: APIRequestContext, id: number) {
    const response = await request.get(`/booking/${id}`);
    expect(response.ok()).toBeTruthy();
    return response.json();
}

export async function updateBooking(request: APIRequestContext, id: number, payload: any, token: string) {
    const response = await request.put(`/booking/${id}`, {
            headers: {
                Cookie: `token=${token}`
            },
            data: payload
        });

        expect(response.ok()).toBeTruthy();
        return response.json();
}
