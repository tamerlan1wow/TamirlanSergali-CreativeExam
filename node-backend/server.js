const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API works");
});

// тут выбираем базу: "mongo" или "postgres"
const DB_TYPE = "postgres";

let paymentRepository;

async function start() {
    if (DB_TYPE === "mongo") {
        const { MongoClient } = require("mongodb");
        const mongoUrl = "mongodb://127.0.0.1:27017";
        const client = new MongoClient(mongoUrl);
        await client.connect();
        console.log("MongoDB connected");

        const db = client.db("paymentdb");
        const paymentsCollection = db.collection("payments");

        const mongoRepo = require("./repository/MongoPaymentRepository");
        paymentRepository = mongoRepo(paymentsCollection);

    } else if (DB_TYPE === "postgres") {
        const { Pool } = require("pg");
        const pool = new Pool({
            user: "postgres",
            host: "localhost",
            database: "paymentdb",
            password: "bebra228_",
            port: 5433,
        });
        console.log("PostgreSQL connected");

        const postgresRepo = require("./repository/PostgresPaymentRepository");
        paymentRepository = postgresRepo(pool);
    }

    const paymentRoutes = require("./routes/payments")(paymentRepository);
    app.use("/payments", paymentRoutes);

    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
}

start();
