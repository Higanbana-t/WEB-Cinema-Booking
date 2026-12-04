export const validate = (zodSchema) => (req, res, next) => {
  const result = zodSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: 'Dữ liệu đầu vào không hợp lệ',
      errors,
    });
  }

  req.body = result.data;
  return next();
};
