const mongoose = require("mongoose");
const dns = require("dns");

// Set fallback DNS servers (like Google DNS) because Node's default resolver (c-ares)
// can fail on certain local/IPv6 network setups with querySrv ECONNREFUSED.
try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (err) {
    console.warn("Could not set fallback DNS servers, using system defaults:", err);
}

let dotenv = require("dotenv")
dotenv.config()

let mongo_db = process.env.mongo_db_url;

mongoose.connect(mongo_db)
.then(() => {
    console.log("Database connected");
})
.catch((err) => {
    console.log("Database not connected");
    console.log(err);
});

module.exports = mongoose;