module.exports = function(paymentsCollection) {
    const { ObjectId } = require('mongodb');

    return {
        create: async (payment) => {
            const doc = {
                amount: payment.amount,
                method: payment.method,
                status: payment.status,
                paymentDate: new Date().toISOString().slice(0, 10)
            };
            const result = await paymentsCollection.insertOne(doc);
            payment.id = result.insertedId.toString();
            payment.paymentDate = doc.paymentDate;
            console.log("Payment saved to MongoDB");
        },

        findById: async (id) => {
            try {
                const doc = await paymentsCollection.findOne({ _id: new ObjectId(id) });
                if (!doc) return null;
                return {
                    id: doc._id.toString(),
                    amount: doc.amount,
                    method: doc.method,
                    status: doc.status,
                    paymentDate: doc.paymentDate
                };
            } catch (err) {
                console.error("Invalid ObjectId:", id);
                return null;
            }
        },

        findAll: async () => {
            const docs = await paymentsCollection.find().toArray();
            return docs.map(doc => ({
                id: doc._id.toString(),
                amount: doc.amount,
                method: doc.method,
                status: doc.status,
                paymentDate: doc.paymentDate
            }));
        },

        update: async (id, payment) => {
            const newDate = new Date().toISOString().slice(0, 10);
            await paymentsCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: { amount: payment.amount, method: payment.method, status: payment.status, paymentDate: newDate } }
            );
            payment.paymentDate = newDate;
            console.log("Payment updated in MongoDB");
        },

        delete: async (id) => {
            await paymentsCollection.deleteOne({ _id: new ObjectId(id) });
            console.log("Payment deleted from MongoDB");
        }
    };
};
