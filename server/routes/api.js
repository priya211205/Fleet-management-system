import express from 'express';
import Slot from '../models/Slot.js';
import Booking from '../models/Booking.js';

const router = express.Router();

// @route   GET /api/slots
// @desc    Get all slots (optional filter by office)
router.get('/slots', async (req, res) => {
    try {
        const { office } = req.query;
        const query = office ? { office } : {};

        // Sort by slotNumber numerically if possible, otherwise string sort
        // Since slotNumber is string, we might want to ensure they are sorted naturally
        // But for now, simple find is fine.
        const slots = await Slot.find(query).sort({ slotNumber: 1 });
        res.json(slots);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/slots/initialize
// @desc    Initialize 50 slots for an office (Dev/Admin tool)
router.post('/slots/initialize', async (req, res) => {
    const { office } = req.body;
    if (!office) {
        return res.status(400).json({ message: "Office is required" });
    }

    try {
        // Check if slots already exist
        const count = await Slot.countDocuments({ office });
        if (count > 0) {
            return res.status(400).json({ message: "Slots already initialized for this office" });
        }

        const slots = [];
        // Create 50 slots
        // Strategy: 1-30 Cars, 31-50 Bikes
        for (let i = 1; i <= 50; i++) {
            slots.push({
                slotNumber: i.toString(),
                type: i <= 30 ? 'Car' : 'Bike',
                office: office,
                isBooked: false
            });
        }

        await Slot.insertMany(slots);
        res.json({ message: `Initialized 50 slots for ${office}` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/book
// @desc    Book a slot
router.post('/book', async (req, res) => {
    const { slotNumber, office, user, startTime, endTime } = req.body;

    try {
        const slot = await Slot.findOne({ slotNumber, office });
        if (!slot) {
            return res.status(404).json({ message: "Slot not found" });
        }

        if (slot.isBooked) {
            return res.status(400).json({ message: "Slot is already booked" });
        }

        // Mark slot as booked
        slot.isBooked = true;
        slot.bookedBy = user; // keeping simple string for now
        slot.bookedDate = new Date();
        await slot.save();

        // Create booking record
        const booking = await Booking.create({
            slotNumber,
            office,
            user,
            startTime,
            endTime,
            status: 'Active'
        });

        res.json({ message: "Booking successful", booking, slot });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/cancel
// @desc    Cancel a booking (by slot and office)
router.post('/cancel', async (req, res) => {
    const { slotNumber, office } = req.body;

    try {
        const slot = await Slot.findOne({ slotNumber, office });
        if (!slot) {
            return res.status(404).json({ message: "Slot not found" });
        }

        if (!slot.isBooked) {
            return res.status(400).json({ message: "Slot is not booked" });
        }

        // Find active booking to close it
        // We assume the most recent active booking for this slot is the one to cancel
        const booking = await Booking.findOne({
            slotNumber,
            office,
            status: 'Active'
        }).sort({ createdAt: -1 });

        if (booking) {
            booking.status = 'Cancelled';
            await booking.save();
        }

        // Free the slot
        slot.isBooked = false;
        slot.bookedBy = null;
        slot.bookedDate = null;
        await slot.save();

        res.json({ message: "Booking cancelled", slot });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
