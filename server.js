const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// جعل مجلد public متاح للزوار
app.use(express.static(path.join(__dirname, 'public')));

// أي رابط غير موجود
app.get('*', (req, res) => {
    res.status(404).send('Page not found');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
