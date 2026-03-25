const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number] // [lng, lat]
    },
    category: { type: String, enum: ['Theft', 'Harassment', 'Suspicious Activity', 'Poor Lighting', 'Tourist Scam'], required: true },
    description: { type: String },
    severity: { type: Number, min: 1, max: 5, default: 3 },
    status: { type: String, enum: ['pending', 'verified', 'spam'], default: 'pending' },
    imageUrl: { type: String },
    timestamp: { type: Date, default: Date.now }
});

reportSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Report', reportSchema);
