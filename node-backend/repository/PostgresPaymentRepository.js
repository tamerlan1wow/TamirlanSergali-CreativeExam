module.exports = function(pool) {
    return {
        create: async (payment) => {
            const result = await pool.query(
                "INSERT INTO payments(amount, method, status, payment_date) VALUES ($1, $2, $3, $4) RETURNING id, payment_date",
                [payment.amount, payment.method, payment.status, new Date()]
            );
            payment.id = result.rows[0].id;
            payment.paymentDate = result.rows[0].payment_date;
            console.log("Payment saved to PostgreSQL");
        },
        findById: async (id) => {
            const result = await pool.query("SELECT * FROM payments WHERE id = $1", [id]);
            if (result.rows.length === 0) return null;
            const row = result.rows[0];
            return { id: row.id, amount: row.amount, method: row.method, status: row.status, paymentDate: row.payment_date };
        },
        findAll: async () => {
            const result = await pool.query("SELECT * FROM payments");
            return result.rows.map(row => ({ id: row.id, amount: row.amount, method: row.method, status: row.status, paymentDate: row.payment_date }));
        },
        update: async (id, payment) => {
            const result = await pool.query(
                "UPDATE payments SET amount=$1, method=$2, status=$3, payment_date=$4 WHERE id=$5 RETURNING payment_date",
                [payment.amount, payment.method, payment.status, new Date(), id]
            );
            if (result.rows.length > 0) {
                payment.paymentDate = result.rows[0].payment_date;
            }
            console.log("Payment updated in PostgreSQL");
        },
        delete: async (id) => {
            await pool.query("DELETE FROM payments WHERE id=$1", [id]);
            console.log("Payment deleted from PostgreSQL");
        }
    };
};
