// Centralised API client 
// The external API returns: { TABLE_DATA: { data: [ [name, position, city, age, start_date, salary], ... ] } }
// Each row is a plain array – we normalise it into friendly objects here.

const REMOTE_API_URL = 'https://backend.jotish.in/backend_dev/gettabledata.php';
const LOCAL_API_URL = 'http://localhost:5000/api/data/list';

const normaliseRow = (row, index) => ({
    id: index + 1,
    employee_name: row[0] || 'Unknown',
    position: row[1] || '',
    city: row[2] || '',
    employee_age: row[3] || '',
    start_date: row[4] || '',
    employee_salary: parseInt((row[5] || '$0').replace(/[$,]/g, ''), 10) || 0,
});

export const fetchTableData = async () => {
    try {
        const response = await fetch(REMOTE_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'test', password: '123456' })
        });

        if (!response.ok) throw new Error('Remote API error');

        const result = await response.json();

        // Structure: { TABLE_DATA: { data: [[...], [...], ...] } }
        const rows = result?.TABLE_DATA?.data;
        if (Array.isArray(rows) && rows.length > 0 && Array.isArray(rows[0])) {
            return rows.map(normaliseRow);
        }

        // Fallback: maybe already plain objects (future-proof)
        if (Array.isArray(rows)) return rows;

        throw new Error('Unexpected API format');
    } catch {
        // Fallback to local backend
        try {
            const res = await fetch(LOCAL_API_URL);
            const local = await res.json();
            return local?.data || [];
        } catch {
            return [];
        }
    }
};
