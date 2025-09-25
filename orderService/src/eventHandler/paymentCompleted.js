const orderModel = require('../Model/orderModel')
module.exports = async (message) => {

    try {

        const transactionId = message.payload.transactionId;
        console.log("updating status", transactionId);
        const order = await orderModel.updateOne({ transactionId: transactionId }, {
            status: 'PAYMENT_COMPLETED'
        });
        // console.log("updated order", order);

    }
    catch (e) {
        console.log(e);
    }
    //Payment Completed Status Updated on Order Service
}