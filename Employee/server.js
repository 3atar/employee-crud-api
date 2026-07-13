import express from "express";
import pool from "./dbconnection.js";

const app = express();
const PORT = 3000;


app.use(express.json());


app.get("/employees", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM Employees ORDER BY ID");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/employees/:id", async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM Employees WHERE ID = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});

app.post("/employees", async (req, res) => {

    const { id, name, phone_number, salary, department_id } = req.body;

    if (!id || !name || !phone_number || !salary || !department_id) {
        return res.status(400).json({
            message: "Please fill all fields."
        });
    }

    try {

        await pool.query(
            `INSERT INTO Employees
            (ID, Name, phone_number, salary, Department_ID)
            VALUES ($1,$2,$3,$4,$5)`,
            [id, name, phone_number, salary, department_id]
        );

        res.status(201).json({
            message: "Employee added successfully."
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});


app.put("/employees/:id", async (req, res) => {

    const { id } = req.params;
    const { name, phone_number, salary, department_id } = req.body;

    try {

        const result = await pool.query(
            `UPDATE Employees
             SET Name = $1,
                 phone_number = $2,
                 salary = $3,
                 Department_ID = $4
             WHERE ID = $5`,
            [name, phone_number, salary, department_id, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee updated successfully."
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});


app.delete("/employees/:id", async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "DELETE FROM Employees WHERE ID = $1",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee deleted "
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});