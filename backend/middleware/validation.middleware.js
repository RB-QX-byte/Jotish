export const validate = (schema) => (req, res, next) => {
    // In a real app we would use Joi or Zod here to validate req.body against the schema
    console.log("Validating request body:", req.body);
    next();
};
