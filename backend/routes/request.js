const express = require("express");
const router = express.Router();
const db = require("../config/db");


// ✅ Submit Request
router.post("/submit", (req, res) => {

  const { user_id, type, data } = req.body;

  db.query(
    "INSERT INTO requests (user_id, type, data, status, current_approver) VALUES (?, ?, ?, ?, ?)",
    [user_id, type, JSON.stringify(data), "pending_hod", 1],

    (err) => {

      if (err) {
        console.error(err);

        return res.status(500).json({
          error: "Error submitting request"
        });
      }

      res.json({
        message: "Request saved successfully"
      });

    }
  );
});



router.get("/hod-requests", (req, res) => {

  console.log("HOD route called");

  db.query(
    "SELECT * FROM requests",

    (err, results) => {

      if (err) {
        console.log(err);

        return res.status(500).json({
          error: "Database error"
        });
      }

      console.log(results);

      res.json(results);

    }
  );

});


// ✅ Approve Request
router.post("/hod-approve/:id", (req, res) => {

  const requestId = req.params.id;

  db.query(
    "UPDATE requests SET status = ? WHERE id = ?",
    ["approved_by_hod", requestId],

    (err) => {

      if (err) {
        return res.status(500).json({
          error: "Approval failed"
        });
      }

      res.json({
        message: "Request approved"
      });

    }
  );

});


// ✅ Cancel Request
router.post("/cancel-request/:id", (req, res) => {

  const requestId = req.params.id;

  db.query(
    "UPDATE requests SET status = ? WHERE id = ?",
    ["cancelled", requestId],

    (err) => {

      if (err) {
        return res.status(500).json({
          error: "Cancel failed"
        });
      }

      res.json({
        message: "Request cancelled"
      });

    }
  );

});


module.exports = router;