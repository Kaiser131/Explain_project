const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const jwt = require('jsonwebtoken');
const port = process.env.PORT || 5000;

// middleware
const corsOptions = {
    origin: ['https://hc-client.vercel.app', 'http://localhost:5173', 'https://handson-5ec84.web.app'],
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());


// mongo db connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.tv3to.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function run() {
    try {
        const db = client.db('HandsOn');
        const usersCollection = db.collection('users');
        const eventsFeedDataCollection = db.collection('eventFeedDatas');
        const eventAttendeeListsCollection = db.collection('attendeeLists');
        const commentsCollection = db.collection('comments');
        const teamsCollection = db.collection('team');
        const teamsMembersCollection = db.collection('teamMembers');

        // start

        // code here

        // end

        // Send a ping to confirm a successful connection
        // await client.db('admin').command({ ping: 1 });
        // console.log(
        // 'Pinged your deployment. You successfully connected to MongoDB!'
        // );
    } finally {
        // Ensures that the client will close when you finish/error
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Server is Running For HandsOn');
});


app.listen(port, () => {
    console.log(`HandsOn is running on port ${port}`);
});

