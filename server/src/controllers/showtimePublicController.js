import Movie from '../models/Movie.js';
import Showtime from '../models/Showtime.js';

export const getMovieDetail = async (req, res, next) => {
  try {
    // TODO (TV2): trả về chi tiết phim kèm các suất chiếu sắp tới (lọc startTime >= now, nhóm theo ngày)
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy phim',
      });
    }

    const showtimes = await Showtime.find({ movieId: movie._id })
      .populate('roomId', 'name normalPrice vipPrice')
      .sort({ startTime: 1 });

    return res.status(200).json({
      success: true,
      data: {
        movie,
        showtimes,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getShowtimes = async (req, res, next) => {
  try {
    const { movieId } = req.query;
    const filter = movieId ? { movieId } : {};

    // TODO (TV2): lọc thêm theo ngày (date), phòng chiếu và sắp xếp theo giờ chiếu
    const showtimes = await Showtime.find(filter)
      .populate('roomId', 'name rows cols vipRows normalPrice vipPrice')
      .sort({ startTime: 1 });

    return res.status(200).json({
      success: true,
      data: showtimes,
    });
  } catch (error) {
    return next(error);
  }
};

export const getShowtimeById = async (req, res, next) => {
  try {
    const showtime = await Showtime.findById(req.params.id)
      .populate('movieId')
      .populate('roomId');

    if (!showtime) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy suất chiếu',
      });
    }

    return res.status(200).json({
      success: true,
      data: showtime,
    });
  } catch (error) {
    return next(error);
  }
};

export const getShowtimeSeats = async (_req, res) => {
  // TODO (TV2): trả nhanh bookedSeats cho polling
  return res.status(501).json({
    success: false,
    message: 'Chức năng polling trạng thái ghế chưa được triển khai (TODO TV2)',
  });
};
