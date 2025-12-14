package edu.payment.repository;

import edu.payment.model.Payment;
import com.mongodb.client.*;
import org.bson.Document;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import static com.mongodb.client.model.Filters.eq;

public class MongoPaymentRepository implements PaymentRepository {

    private final MongoCollection<Document> collection;

    public MongoPaymentRepository() {
        MongoClient mongoClient = MongoClients.create("mongodb://localhost:27017");
        MongoDatabase database = mongoClient.getDatabase("paymentdb");
        collection = database.getCollection("payments");
    }

    @Override
    public void create(Payment payment) {
        Document doc = new Document()
                .append("amount", payment.getAmount())
                .append("method", payment.getMethod())
                .append("status", payment.getStatus())
                .append("paymentDate", payment.getPaymentDate().toString());
        collection.insertOne(doc);
        payment.setId(doc.getObjectId("_id").hashCode()); // временно для id
        System.out.println("Payment saved to MongoDB");
    }

    @Override
    public Payment findById(int id) {
        Document doc = collection.find(eq("_id", id)).first();
        if (doc == null) return null;
        return new Payment(
                doc.getObjectId("_id").hashCode(),
                doc.getDouble("amount"),
                doc.getString("method"),
                doc.getString("status"),
                LocalDate.parse(doc.getString("paymentDate"))
        );
    }

    @Override
    public List<Payment> findAll() {
        List<Payment> payments = new ArrayList<>();
        for (Document doc : collection.find()) {
            payments.add(new Payment(
                    doc.getObjectId("_id").hashCode(),
                    doc.getDouble("amount"),
                    doc.getString("method"),
                    doc.getString("status"),
                    LocalDate.parse(doc.getString("paymentDate"))
            ));
        }
        return payments;
    }

    @Override
    public void update(Payment payment) {
        Document update = new Document("$set", new Document()
                .append("amount", payment.getAmount())
                .append("method", payment.getMethod())
                .append("status", payment.getStatus())
                .append("paymentDate", payment.getPaymentDate().toString()));
        collection.updateOne(eq("_id", payment.getId()), update);
        System.out.println("Payment updated in MongoDB");
    }

    @Override
    public void delete(int id) {
        collection.deleteOne(eq("_id", id));
        System.out.println("Payment deleted from MongoDB");
    }
}
