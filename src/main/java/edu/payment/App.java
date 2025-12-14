package edu.payment;

import edu.payment.model.Payment;
import edu.payment.repository.*;
import edu.payment.service.PaymentService;
import java.time.LocalDate;

public class App {

    public static void main(String[] args) {

        PaymentRepository repository =
        new PostgresPaymentRepository();
        //new MongoPaymentRepository();

        PaymentService service = new PaymentService(repository);

        service.createPayment(new Payment(1, 150.0, "card", "completed", LocalDate.now()));
        service.createPayment(new Payment(2, 99.9, "paypal", "pending", LocalDate.now()));

        service.getAllPayments().forEach(p ->
                System.out.println(p.getId() + " " + p.getAmount() + " " + p.getMethod())
        );

        service.updatePayment(new Payment(2, 120.0, "paypal", "completed", LocalDate.now()));

        service.deletePayment(1);

        System.out.println("After update and delete:");
        service.getAllPayments().forEach(p ->
                System.out.println(p.getId() + " " + p.getAmount() + " " + p.getStatus())
        );
    }
}
