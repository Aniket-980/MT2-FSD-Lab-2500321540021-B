const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {

    fs.readFile('index.html', 'utf8', (err, data) => {

        if (err) {
            res.status(500).send('Error reading HTML file');
            return;
        }

        res.send(data);
    });

});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
