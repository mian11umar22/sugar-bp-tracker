import mongoose from 'mongoose';

const SugarReadingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    timeSlot: {
        type: String,
        enum: ['morning', 'afternoon', 'evening'],
        required: true,
    },
    reading: {
        type: Number,
        required: true,
    },
    medicine: {
        type: String,
        default: '',
    },
    notes: {
        type: String,
        default: '',
    },
}, { timestamps: true });

export default mongoose.models.SugarReading || mongoose.model('SugarReading', SugarReadingSchema);
