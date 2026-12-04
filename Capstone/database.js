
let mysql = require('mysql2');

let con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DoaneUniversity2028!"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");

    con.query("CREATE DATABASE CollegeRegistrationDB", function(err, result) {
        if (err) throw err;
        console.log("Database created");
        con.end();
    });
});
