import { Booking } from "../models/booking";

export function createBookingData(): Booking {
    return {
        firstname: 'John',
        lastname: 'Doe',
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
            checkin: '2024-01-01',
            checkout: '2024-01-10'
        },
        additionalneeds: 'Breakfast'
    };
}
