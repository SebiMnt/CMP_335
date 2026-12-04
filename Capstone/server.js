
let express = require('express');
let mysql = require('mysql2');

let app = express();

app.use(express.json());
app.use(express.static('.'));

let con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DoaneUniversity2028!",
    database: "CollegeRegistrationDB"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");

    // GET - Retrieve all students
    app.get('/api/students', function(req, res) {
        con.query("SELECT * FROM Student", function(err, result, fields) {
            if (err) throw err;
            res.send(result);
        });
    });

    // GET - Retrieve one student by ID
    app.get('/api/students/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid student ID");
        }

        let sql = "SELECT * FROM Student WHERE student_id = ?";

        con.query(sql, [id], function(err, result, fields) {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).send("Student not found");
            }

            res.send(result[0]);
        });
    });


    // POST - Create a new student
    app.post('/api/students', function(req, res) {

        let sql = "INSERT INTO Student (last_name, first_name, email) VALUES (?, ?, ?)";

        let values = [
            req.body.last_name,
            req.body.first_name,
            req.body.email
        ];

        if (!req.body.last_name || !req.body.first_name) {
            return res.status(400).send("Last name and first name are required");
        }

        con.query(sql, values, function(err, result) {
            if (err) throw err;

            res.send("1 student inserted. Student ID: " + result.insertId);
        });
    });


    // PUT - Update a student by ID
    app.put('/api/students/:id', function(req, res) {

        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid student ID");
        }

        if (!req.body.last_name || !req.body.first_name) {
            return res.status(400).send("Last name and first name are required");
        }

        let sql = "UPDATE Student SET last_name = ?, first_name = ?, email = ? WHERE student_id = ?";

        let values = [
            req.body.last_name,
            req.body.first_name,
            req.body.email || null,
            id
        ];

        con.query(sql, values, function(err, result) {
            if (err) throw err;

            if (result.affectedRows === 0) {
                return res.status(404).send("Student not found");
            }

            res.send(result.affectedRows + " student updated");
        });
    });



    // DELETE - Delete a student by ID
    app.delete('/api/students/:id', function(req, res) {

        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid student ID");
        }

        let sql = "DELETE FROM Student WHERE student_id = ?";

        con.query(sql, [id], function(err, result) {
            if (err) throw err;

            if (result.affectedRows === 0) {
                return res.status(404).send("Student not found");
            }

            res.send(result.affectedRows + " student deleted");
        });
    });

    // GET - Retrieve all faculty
    app.get('/api/faculty', function(req, res) {
        con.query("SELECT * FROM Faculty", function(err, result, fields) {
            if (err) throw err;
            res.send(result);
        });
    });

    // GET - Retrieve one faculty member by ID
    app.get('/api/faculty/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid faculty ID");
        }

        let sql = "SELECT * FROM Faculty WHERE faculty_id = ?";

        con.query(sql, [id], function(err, result, fields) {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).send("Faculty not found");
            }

            res.send(result[0]);
        });
    });

    // GET - Retrieve all courses
    app.get('/api/courses', function(req, res) {
        con.query("SELECT * FROM Course", function(err, result, fields) {
            if (err) throw err;
            res.send(result);
        });
    });

    // GET - Retrieve one course by ID
    app.get('/api/courses/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid course ID");
        }

        let sql = "SELECT * FROM Course WHERE course_id = ?";

        con.query(sql, [id], function(err, result, fields) {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).send("Course not found");
            }

            res.send(result[0]);
        });
    });

    // POST - Create a new faculty member
    app.post('/api/faculty', function(req, res) {
        let sql = "INSERT INTO Faculty (last_name, first_name, email) VALUES (?, ?, ?)";

        let values = [
            req.body.last_name,
            req.body.first_name,
            req.body.email
        ];

        if (!req.body.last_name || !req.body.first_name) {
            return res.status(400).send("Last name and first name are required");
        }

        con.query(sql, values, function(err, result) {
            if (err) throw err;
            res.send("1 faculty member inserted. Faculty ID: " + result.insertId);
        });
    });

    // POST - Create a new course
    app.post('/api/courses', function(req, res) {
        let sql = "INSERT INTO Course (course_number, course_name, faculty_id, enrollment_limit) VALUES (?, ?, ?, ?)";

        let values = [
            req.body.course_number,
            req.body.course_name,
            req.body.faculty_id,
            req.body.enrollment_limit
        ];

        if (!req.body.course_number || !req.body.course_name || !req.body.faculty_id || !req.body.enrollment_limit) {
            return res.status(400).send("Course number, course name, faculty ID, and enrollment limit are required");
        }

        con.query(sql, values, function(err, result) {
            if (err) throw err;
            res.send("1 course inserted. Course ID: " + result.insertId);
        });
    });

    // PUT - Update a faculty member by ID
    app.put('/api/faculty/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid faculty ID");
        }

        if (!req.body.last_name || !req.body.first_name) {
            return res.status(400).send("Last name and first name are required");
        }

        let sql = "UPDATE Faculty SET last_name = ?, first_name = ?, email = ? WHERE faculty_id = ?";

        let values = [
            req.body.last_name,
            req.body.first_name,
            req.body.email || null,
            id
        ];

        con.query(sql, values, function(err, result) {
            if (err) throw err;

            if (result.affectedRows === 0) {
                return res.status(404).send("Faculty not found");
            }

            res.send(result.affectedRows + " faculty member updated");
        });
    });

    // PUT - Update a course by ID
    app.put('/api/courses/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid course ID");
        }

        if (!req.body.course_number || !req.body.course_name ||
            !req.body.faculty_id || !req.body.enrollment_limit) {
            return res.status(400).send("Course number, course name, faculty ID, and enrollment limit are required");
        }

        let sql = "UPDATE Course SET course_number = ?, course_name = ?, faculty_id = ?, enrollment_limit = ? WHERE course_id = ?";

        let values = [
            req.body.course_number,
            req.body.course_name,
            req.body.faculty_id,
            req.body.enrollment_limit,
            id
        ];

        con.query(sql, values, function(err, result) {
            if (err) throw err;

            if (result.affectedRows === 0) {
                return res.status(404).send("Course not found");
            }

            res.send(result.affectedRows + " course updated");
        });
    });

    // DELETE - Delete a faculty member by ID
    app.delete('/api/faculty/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid faculty ID");
        }

        // Check if faculty member exists
        let sql = "SELECT * FROM Faculty WHERE faculty_id = ?";

        con.query(sql, [id], function(err, result) {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).send("Faculty not found");
            }

            // Check if faculty member is assigned to a course
            let sql = "SELECT * FROM Course WHERE faculty_id = ?";

            con.query(sql, [id], function(err, result) {
                if (err) throw err;

                if (result.length > 0) {
                    return res.status(400).send("Cannot delete faculty member because they are assigned to a course");
                }

                // Delete faculty member
                let sql = "DELETE FROM Faculty WHERE faculty_id = ?";

                con.query(sql, [id], function(err, result) {
                    if (err) throw err;
                    res.send(result.affectedRows + " faculty member deleted");
                });
            });
        });
    });

    // DELETE - Delete a course by ID
    app.delete('/api/courses/:id', function(req, res) {
        let id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).send("Invalid course ID");
        }

        // Check if course exists
        let sql = "SELECT * FROM Course WHERE course_id = ?";

        con.query(sql, [id], function(err, result) {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).send("Course not found");
            }

            // Delete course
            let sql = "DELETE FROM Course WHERE course_id = ?";

            con.query(sql, [id], function(err, result) {
                if (err) throw err;
                res.send(result.affectedRows + " course deleted");
            });
        });
    });

    app.listen(3000, function() {
        console.log("Server running on port 3000");
    });
});
