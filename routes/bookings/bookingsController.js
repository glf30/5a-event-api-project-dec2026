const Booking = require("./bookingsModel");
const Event = require("../events/eventsModel");

const createBooking = async (req,res) => {
    try {
        // creating a booking with a calculated totalPrice
        // we DO NOT send totalPrice in our request body

        // totalPrice = eventPrice  * bookingQuantity

        // eventPrice
        // req.body.event
        const event = await Event.findById(req.body.event);

        const totalPrice = event.price * req.body.quantity;

        // updating the request body with the correct total price
        req.body.totalPrice = totalPrice;

        const newBooking = await Booking.create(req.body);
        res.json(newBooking)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { createBooking }