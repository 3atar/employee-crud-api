import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

app.get("/employees", async (req, res) => {
    try {
        const employees = await prisma.employees.findMany();

        res.json(employees);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get("/employees/:id", async (req, res) => {
    const { id } = Number(req.params.id);
    try {
        const employee = await prisma.employees.findUnique({
            where: {id:id}
        });

        if (!employee) {
            return res.status(404).json({
                error: "Employee not found"
            });
        }

        res.json(employee);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


app.post("/employees",async(req,res)=>{
    const {id,name,salary,department_id,phone_number} = req.body;
    try {
        const employee = await prisma.employees.create({
            data:{
                id,
                name,
                salary,
                department_id,
                phone_number
            }
        });
        if (!id || !name || !phone_number || !salary || !department_id) 
        {
        return res.status(400).json({
            message: "Please fill all fields."
        });
        }


        res.status(201).json(employee);

    } 
    catch (err) 
    {
        res.status(500).json({
            error: err.message
        });
    }
});

app.put("/employees/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { name, salary, department_id, phone_number } = req.body;
    try {
        const employee = await prisma.employees.update({
            where: { id: id },
            data: {
                name,
                salary,
                department_id,
                phone_number
            }
        });

        res.json(employee);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.delete("/employees/:id", async (req, res) => {
    const id = Number(req.params.id); 
    try {
        const employee = await prisma.employees.delete({
            where: { id: id }
        });         
    } 
       catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
 
});



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});