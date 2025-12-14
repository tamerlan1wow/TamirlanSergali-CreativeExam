package edu.payment.repository;

import edu.payment.model.Payment;
import java.util.List;

public interface PaymentRepository {
    void create(Payment payment);
    Payment findById(int id);
    List<Payment> findAll();
    void update(Payment payment);
    void delete(int id);
}
