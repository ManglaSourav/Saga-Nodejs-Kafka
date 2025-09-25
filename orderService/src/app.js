const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const Consumer = require('../../kafkaBroker/kafkaHandler/Consumer');
const eventHandler = require('./eventHandler');
const CreateOrder = require('./Controller/createOrder');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
const pass = "Test@123"
const uri = `mongodb+srv://Test:${pass}@cluster0.937ib.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(data => {

        app.post('/createorder', CreateOrder);

        const PORT = 3000;

        app.listen(PORT, () => {
            console.log('server is running on port 3000');
        })

        const consumer = new Consumer();

        consumer.addTopics(["ORDER_SERVICE", "SERVICE_REPLY"]).then(() => {

            consumer.consume(message => {
                console.log("consumed message", message);
                eventHandler(JSON.parse(message));
            })
        })

    })
    .catch(err => {
        console.log(`Error in Mongo Connection ${err}`)
    })


try {
    const consumer = new Consumer();

    consumer.addTopics(["ORCHESTATOR_SERVICE"]).then(() => {
        consumer.consume(message => {
            console.log("consumed message", message);
            eventHandler(JSON.parse(message.value));
        })
    })
    // console.log("Payment service Started Successfully");

}
catch (e) {
    console.log(`Orchestrator Error ${e}`);
}




