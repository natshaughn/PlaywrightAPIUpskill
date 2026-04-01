import { expect } from '@playwright/test';
import { ApiClient } from '../config/apiClient';
import { Booking } from '../models/booking';

export class BookingService extends ApiClient {

    async createBooking(payload: Booking) {
        const response = await this.request.post('/booking', {
            data: payload
        });
        expect(response.ok()).toBeTruthy();
        return response.json();
    }

    async deleteBooking(id: number, token: string) {
        const response = await this.request.delete(`/booking/${id}`, {
            headers: {
                Cookie: `token=${token}`
            }
        });
        expect(response.status()).toBe(201);
    }

    async getBooking(id: number) {
        const response = await this.request.get(`/booking/${id}`);
        expect(response.ok()).toBeTruthy();
        return response.json();
    }

    async updateBooking(id: number, payload: Booking, token: string) {
        const response = await this.request.put(`/booking/${id}`, {
            headers: {
                Cookie: `token=${token}`
            },
            data: payload
        });
        expect(response.ok()).toBeTruthy();
        return response.json();
    }
}
