import Movie from '../models/Movie.js';

export const getMovies = async (_req, res, next) => {
  try {
    // TODO (TV1): lọc $regex, $in, status, ngày chiếu, phân trang server
    const movies = await Movie.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: movies,
    });
  } catch (error) {
    return next(error);
  }
};
