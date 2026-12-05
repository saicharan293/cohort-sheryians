const app = require('../Backend/src/app');
const connectToDb = require('./config/database');

connectToDb();

app.listen(3000, () => {
    console.log("server is running on port : 3000")
});