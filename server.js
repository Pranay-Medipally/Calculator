const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Calculator API
app.post('/calculate', (req, res) => {
    const { num1, num2, operation } = req.body;

    let result;

    if (operation === 'add') result = num1 + num2;
    else if (operation === 'sub') result = num1 - num2;
    else if (operation === 'mul') result = num1 * num2;
    else if (operation === 'div') {
        if (num2 == 0) {
            return res.json({ error: "Cannot divide by zero" });
        }
        result = num1 / num2;
    } else {
        return res.json({ error: "Invalid operation" });
    }

    res.json({ result });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
