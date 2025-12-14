package edu.payment.service;

import edu.payment.model.Payment;
import edu.payment.repository.PaymentRepository;
import java.util.List;

public class PaymentService {

    private final PaymentRepository repository;

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    public void createPayment(Payment payment) {
        repository.create(payment);
    }

    public Payment getPayment(int id) {
        return repository.findById(id);
    }

    public List<Payment> getAllPayments() {
        return repository.findAll();
    }

    public void updatePayment(Payment payment) {
        repository.update(payment);
    }

    public void deletePayment(int id) {
        repository.delete(id);
    }
}
