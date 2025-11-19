
const express = require('express');
const ajaxStudentController = require('../controllers/ajaxStudent.controller');
const uploadProfileImage = require('../helper/UploadImage');


const router = express.Router();
// PAGE
router.get("/", ajaxStudentController.getStudentsPage);

// CREATE
router.post(
  "/ajax/create/user",
  uploadProfileImage.single("profileImage"),
  ajaxStudentController.createStudent
);

// UPDATE
router.post(
  "/ajax/update/user/:id",
  uploadProfileImage.single("profileImage"),
  ajaxStudentController.updateStudent
);

// DELETE
router.delete(
  "/ajax/delete/user/:id",
  ajaxStudentController.deleteStudent
);

router.get("/ajax/search", ajaxStudentController.searchStudents);


module.exports = router