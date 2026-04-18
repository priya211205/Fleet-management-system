import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    slotNumber: {
        type: String,
        required: true,
    },
    office: {
        type: String,
        required: true,
    },
    user: {
        type: String,
        required: true,
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['Active', 'Completed', 'Cancelled'],
        default: 'Active',
    },
}, {
    timestamps: true
});

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
