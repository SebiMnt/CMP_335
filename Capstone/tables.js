
let mysql = require('mysql2');

let con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DoaneUniversity2028!",
    database: "CollegeRegistrationDB"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");

    // Create Student table
    let sql = "CREATE TABLE IF NOT EXISTS Student (student_id INT AUTO_INCREMENT PRIMARY KEY, last_name VARCHAR(255) NOT NULL, first_name VARCHAR(255) NOT NULL, email VARCHAR(255))";

    con.query(sql, function(err, result) {
        if (err) throw err;
        console.log("Student table created");

        // Create Faculty table
        let sql = "CREATE TABLE IF NOT EXISTS Faculty (faculty_id INT AUTO_INCREMENT PRIMARY KEY, last_name VARCHAR(255) NOT NULL, first_name VARCHAR(255) NOT NULL, email VARCHAR(255))";

        con.query(sql, function(err, result) {
            if (err) throw err;
            console.log("Faculty table created");

            // Create Course table
            let sql = "CREATE TABLE IF NOT EXISTS Course (course_id INT AUTO_INCREMENT PRIMARY KEY, course_number VARCHAR(50) NOT NULL, course_name VARCHAR(255) NOT NULL, faculty_id INT NOT NULL, enrollment_limit INT NOT NULL, FOREIGN KEY (faculty_id) REFERENCES Faculty(faculty_id))";

            con.query(sql, function(err, result) {
                if (err) throw err;
                console.log("Course table created");

                con.end();
            });
        });
    });
});
