javascriptconst express = require('express');
const app = express();

app.use(express.json());

// หน้าแรกสำหรับเช็กว่าบอททำงานไหม
app.get('/', (req, res) => {
    res.send('LINE Bot ของฉันทำงานปกติ!');
});

// ส่วนรับสัญญาณ Webhook จาก LINE
app.post('/webhook', (req, res) => {
    const events = req.body.events;
    
    // ตรงนี้แหละครับที่จะพ่นข้อมูล Logs ออกมาให้เราเห็น Group ID ใน Vercel
    console.log('--- ข้อมูลจาก LINE ---');
    console.log(JSON.stringify(req.body, null, 2));
    
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
