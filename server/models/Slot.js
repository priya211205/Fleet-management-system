import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
    slotNumber: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['Car', 'Bike'],
        required: true,
    },
    isBooked: {
        type: Boolean,
        default: false,
    },
    office: {
        type: String,
        required: true,
    },
    bookedBy: {
        type: String,
        default: null,
    },
    bookedDate: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

// Compound index to ensure unique slot numbers per office
slotSchema.index({ slotNumber: 1, office: 1 }, { unique: true });

const Slot = mongoose.model('Slot', slotSchema);

export default Slot;
