const ajaxStudentModel = require ('../models/student.model');

// BASE URL for image
const BASE_URL = process.env.BASE_URL || 'http://localhost:8000';

class AjaxStudentController {
  // GET STUDENTS PAGE
  async getStudentsPage (req, res) {
    try {
      const students = await ajaxStudentModel.find ().sort ({createdAt: -1});

      res.render ('students', {students});
    } catch (error) {
      console.log (error);
      return res.send ('Error loading students page');
    }
  }

  // CREATE STUDENT
  async createStudent (req, res) {
    try {
      const {name, email, mobile} = req.body;

      let profileImage = '';

      if (req.file) {
        profileImage = `${BASE_URL}/uploads/${req.file.filename}`;
      }

      const user = new ajaxStudentModel ({
        name,
        email,
        mobile,
        profileImage,
      });

      const result = await user.save ();

      return res.status (200).json ({
        status: true,
        message: 'Student created successfully',
        data: result,
      });
    } catch (error) {
      console.log (error);
      return res.status (500).json ({
        status: false,
        message: 'Error creating student',
      });
    }
  }

  // UPDATE STUDENT
  async updateStudent (req, res) {
    try {
      const id = req.params.id;

      const {name, email, mobile} = req.body;

      let updateData = {name, email, mobile};

      if (req.file) {
        updateData.profileImage = `${BASE_URL}/uploads/${req.file.filename}`;
      }

      const updated = await ajaxStudentModel.findByIdAndUpdate (
        id,
        updateData,
        {
          new: true,
        }
      );

      return res.status (200).json ({
        status: true,
        message: 'Student updated successfully',
        data: updated,
      });
    } catch (error) {
      console.log (error);
      return res.status (500).json ({
        status: false,
        message: 'Error updating student',
      });
    }
  }

  // DELETE STUDENT
  async deleteStudent (req, res) {
    try {
      const id = req.params.id;

      await ajaxStudentModel.findByIdAndDelete (id);

      return res.status (200).json ({
        status: true,
        message: 'Student deleted successfully',
      });
    } catch (error) {
      console.log (error);
      return res.status (500).json ({
        status: false,
        message: 'Error deleting student',
      });
    }
  }

  // SEARCH STUDENTS (name, email, mobile)
  async searchStudents (req, res) {
    try {
      const {query} = req.query;

      let filter = {};

      if (query && query.trim () !== '') {
        filter = {
          $or: [
            {name: {$regex: query, $options: 'i'}},
            {email: {$regex: query, $options: 'i'}},
            {mobile: {$regex: query, $options: 'i'}},
          ],
        };
      }

      const results = await ajaxStudentModel
        .find (filter)
        .sort ({createdAt: -1});

      return res.status (200).json ({
        status: true,
        data: results,
      });
    } catch (error) {
      console.log (error);
      return res.status (500).json ({status: false, message: 'Search error'});
    }
  }
}

module.exports = new AjaxStudentController ();
