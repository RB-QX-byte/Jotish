import { Router } from "express";

const router = Router();

// Expanded fallback mock data – 12 employees across various cities
const mockEmployees = [
    { id: 1, employee_name: 'Alice Johnson', employee_salary: 92000, employee_age: 34, city: 'New York' },
    { id: 2, employee_name: 'Bob Martinez', employee_salary: 78000, employee_age: 28, city: 'London' },
    { id: 3, employee_name: 'Chen Wei', employee_salary: 115000, employee_age: 41, city: 'Tokyo' },
    { id: 4, employee_name: 'Divya Sharma', employee_salary: 63000, employee_age: 25, city: 'Mumbai' },
    { id: 5, employee_name: 'Ethan Brown', employee_salary: 88000, employee_age: 37, city: 'New York' },
    { id: 6, employee_name: 'Fatima Al-Salem', employee_salary: 70000, employee_age: 30, city: 'Delhi' },
    { id: 7, employee_name: 'George Liu', employee_salary: 105000, employee_age: 45, city: 'Tokyo' },
    { id: 8, employee_name: 'Hannah Schmidt', employee_salary: 82000, employee_age: 33, city: 'London' },
    { id: 9, employee_name: 'Ivan Petrov', employee_salary: 55000, employee_age: 26, city: 'Delhi' },
    { id: 10, employee_name: 'Julia Santos', employee_salary: 97000, employee_age: 39, city: 'New York' },
    { id: 11, employee_name: 'Kenji Tanaka', employee_salary: 74000, employee_age: 31, city: 'Tokyo' },
    { id: 12, employee_name: 'Layla Ahmed', employee_salary: 61000, employee_age: 27, city: 'Mumbai' },
];

router.get("/list", (req, res) => {
    res.json({
        success: true,
        data: mockEmployees
    });
});

export default router;