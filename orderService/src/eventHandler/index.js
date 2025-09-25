const paymentCompleted = require('./paymentCompleted');

const EventHandler = (message) => {
    console.log("\n\n\nhere in eventakndkdwk", message);

    switch (message.type) {
        case 'PAYMENT_COMPLETED_STATE':
            paymentCompleted(message);
            break;

        default:
            break;

    }

}
module.exports = EventHandler;