import { test, expect } from '@playwright/test';
import { createBooking, getBooking } from '../api/bookingClient';
import { createToken } from '../fixtures/auth';

test('create and retrieve booking', async ({ request }) => {
    const bookingPayload = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
        checkin: "2024-01-01",
        checkout: "2024-01-02"
        },
        additionalneeds: "Breakfast"
    };
    
    console.log("Sending payload:", bookingPayload);

    const booking = await createBooking(request, bookingPayload);

    console.log("Create booking response:", booking);

    const bookingId = booking.bookingid;

    console.log("Booking ID:", bookingId);
    console.log(`Check booking here: https://restful-booker.herokuapp.com/booking/${bookingId}`);

    const retrieved = await getBooking(request, bookingId);

    console.log("Retrieved booking:", retrieved);

    expect(retrieved.firstname).toBe("Jim");
});