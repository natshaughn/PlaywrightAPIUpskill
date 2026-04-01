import { test, expect } from '@playwright/test';
import { BookingService } from '../api/bookingService';
import { createToken } from '../fixtures/auth';
import { createBookingData } from '../testData/bookingData';

test('create and retrieve booking', async ({ request }) => {
    const bookingService = new BookingService(request);
    const bookingPayload = createBookingData();
    
    console.log("Sending payload:", bookingPayload);

    const booking = await bookingService.createBooking(bookingPayload);
    console.log("Create booking response:", booking);

    const bookingId = booking.bookingid;
    console.log("Booking ID:", bookingId);
    console.log(`Check booking here: https://restful-booker.herokuapp.com/booking/${bookingId}`);

    const retrieved = await bookingService.getBooking(bookingId);
    console.log("Retrieved booking:", retrieved);

    expect(retrieved.firstname).toBe(bookingPayload.firstname);
});

test('create, update and delete booking', async ({ request }) => {
    const bookingService = new BookingService(request);
    const token = await createToken(request);

    // Create booking
    const bookingPayload = createBookingData();
    console.log("Create booking:", bookingPayload);

    const createdBooking = await bookingService.createBooking(bookingPayload);
    const bookingId = createdBooking.bookingid;
    console.log("Created booking ID:", bookingId);

    expect(bookingId).toBeTruthy();

    // Retrieve booking
    const retrievedBooking = await bookingService.getBooking(bookingId);
    console.log("Retrieved booking:", retrievedBooking);

    expect(retrievedBooking.firstname).toBe(bookingPayload.firstname);
    expect(retrievedBooking.lastname).toBe(bookingPayload.lastname);

    // Update booking
    const updatedPayload = {
        ...bookingPayload,
        firstname: "Jane",
        lastname: "Smith"
    };
    console.log("Updating booking with:", updatedPayload);

    await bookingService.updateBooking(bookingId, updatedPayload, token);

    console.log("Updated booking:", updatedPayload);

    expect(updatedPayload.firstname).toBe("Jane");
    expect(updatedPayload.lastname).toBe("Smith");

    // Delete booking
    console.log("Deleting booking with ID:", bookingId);
    await bookingService.deleteBooking(bookingId, token);
    console.log("Booking deleted");

    // Verify deletion
    const response = await request.get(`/booking/${bookingId}`);
    expect(response.status()).toBe(404);
    console.log("Verified booking deletion, status code:", response.status());
});

// test('create and retrieve booking', async ({ request }) => {
//     const bookingPayload = {
//         firstname: "Jim",
//         lastname: "Brown",
//         totalprice: 111,
//         depositpaid: true,
//         bookingdates: {
//         checkin: "2024-01-01",
//         checkout: "2024-01-02"
//         },
//         additionalneeds: "Breakfast"
//     };
    
//     console.log("Sending payload:", bookingPayload);

//     const booking = await createBooking(request, bookingPayload);

//     console.log("Create booking response:", booking);

//     const bookingId = booking.bookingid;

//     console.log("Booking ID:", bookingId);
//     console.log(`Check booking here: https://restful-booker.herokuapp.com/booking/${bookingId}`);

//     const retrieved = await getBooking(request, bookingId);

//     console.log("Retrieved booking:", retrieved);

//     expect(retrieved.firstname).toBe("Jim");
// });