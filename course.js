const express = require('express')
const router = express.Router()
const connection = require('./mySql')

router.get('/list', (req, res) => { 
    const sqlString = 'SELECT * FROM online_course'
    connection.query(sqlString, (err, result) => {
        if (!err) {
            res.status(200).json({ result: 1, data: result })
        } else {
            res.status(500).json({ result: 0 })
        }
    })
})

router.get('/search/:id', (req, res) => {
    const cid = req.params.id;
    const sqlString = 'SELECT * FROM online_course WHERE course_id = ? '
    connection.query(sqlString, [cid], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ result: 0, message: "Database Error" });
        }
        if (result.length > 0) {
            res.status(200).json({ result: 1, data: result });
        } else {
            res.status(404).json({ result: 0, message: "Course not found" });
        }
    });
});

router.get('/promote', (req, res) => {
    const cid = req.params.id;
    const sqlString = 'SELECT * FROM online_course WHERE promote = 1 '
    connection.query(sqlString, [cid], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ result: 0, message: "Database Error" });
        }
        if (result.length > 0) {
            res.status(200).json({ result: 1, data: result });
        } else {
            res.status(404).json({ result: 0, message: "Course not found" });
        }
    });
});

router.post('/create', (req, res) => {
    const courseBody = req.body;
    const sqlText = 'INSERT INTO `online_course`(`course_id`, `title`, `description`, `duration`, `lecturer`, `category`, `promote`, `course_image`) VALUES (?,?,?,?,?,?,?,?)'
    connection.query(sqlText, [courseBody.course_id, courseBody.title, courseBody.description, courseBody.duration, courseBody.lecturer, courseBody.category, courseBody.promote, courseBody.course_image], (err, result) => {
        if (!err) {
            res.status(201).json({ msg: 'Insert OK' })
        } else {
            res.status(500).json({ msg: err })
        }
    })
})

router.put('/update/:id', (req, res) => {
    const cid = req.params.id
    const editContent = req.body
    const sqlText = 'UPDATE `online_course` SET `title`= ? ,`description`= ? ,`duration`= ? ,`lecturer`= ? ,`category`= ?,`promote`= ? ,`course_image`= ? WHERE `course_id` = ?'
    const updateContent = [
        editContent.title,
        editContent.description,
        editContent.duration,
        editContent.lecturer,
        editContent.category,
        editContent.promote,
        editContent.course_image,
        cid
    ]
    connection.query(sqlText, updateContent, (err, result) => {
        if (!err) {
            if (result.changedRows > 0) {
            res.status(201).json({ msg: 'Update OK' + result })
            } else {
                res.status(200).json({msg: 'Nothing change'})
            }
        } else {
            res.status(500).json({ msg: err })
        }
    })

})

router.delete('/delete/:id', (req, res) => {
    const cid = req.params.id
    const sqlText = 'DELETE FROM online_course WHERE `course_id` = ?'
    connection.query(sqlText,[cid], (err, result) => {
        if (!err) {
            if (result.affectedRows > 0) {
            res.status(200).json({ msg: 'Delete OK'})
            } else {
                res.status(404).json({msg: 'ID Not found'})
            }
        } else {
            res.status(500).json({ msg: err })
        }
    })
})


module.exports = router