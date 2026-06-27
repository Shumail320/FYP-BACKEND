const Course = require('../models/Course');
const User = require('../models/User');

exports.getCourses = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };

    let courses = await Course.find(query);
    const user = await User.findById(req.user.id);

    const transformedCourses = courses.map(c => {
      const courseObj = c.toObject();
      return { ...courseObj, enrolled: user.enrolledCourses.includes(courseObj.id) };
    });

    res.json(transformedCourses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    const user = await User.findById(req.user.id);
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      await user.save();
      await Course.updateOne({ id: courseId }, { $inc: { students: 1 } });
    }
    res.json({ message: 'Enrolled successfully', enrolledCourses: user.enrolledCourses });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};