const { body } = require("express-validator");

exports.taskValidationRules = [
  body("title").notEmpty().withMessage("Title is required"),
  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Invalid priority"),
  body("dueDate").optional().isISO8601().withMessage("Invalid date"),
];
