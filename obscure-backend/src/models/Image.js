const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    image: {
        data: Buffer,
        contentType: String
    },
    barber: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Barber',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    tags: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model('Image', imageSchema);