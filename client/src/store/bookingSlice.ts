import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ICoupon, ISeatSelection } from '../types';

export const MAX_SEATS_PER_BOOKING = 8;

export interface BookingSessionPayload {
  showtimeId: string;
  movieTitle: string;
  roomName: string;
  startTime: string;
}

export interface BookingState {
  showtimeId: string | null;
  movieTitle: string;
  roomName: string;
  startTime: string;
  selectedSeats: ISeatSelection[];
  coupon: ICoupon | null;
}

const initialState: BookingState = {
  showtimeId: null,
  movieTitle: '',
  roomName: '',
  startTime: '',
  selectedSeats: [],
  coupon: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    initBookingSession: (state, action: PayloadAction<BookingSessionPayload>) => {
      const { showtimeId, movieTitle, roomName, startTime } = action.payload;
      return {
        ...state,
        showtimeId,
        movieTitle,
        roomName,
        startTime,
        selectedSeats: [],
        coupon: null,
      };
    },
    toggleSeat: (state, action: PayloadAction<ISeatSelection>) => {
      const targetSeat = action.payload;
      const exists = state.selectedSeats.some((seat) => seat.code === targetSeat.code);

      if (exists) {
        return {
          ...state,
          selectedSeats: state.selectedSeats.filter(
            (seat) => seat.code !== targetSeat.code
          ),
        };
      }

      if (state.selectedSeats.length >= MAX_SEATS_PER_BOOKING) {
        return state;
      }

      return {
        ...state,
        selectedSeats: [...state.selectedSeats, targetSeat],
      };
    },
    applyCoupon: (state, action: PayloadAction<ICoupon | null>) => ({
      ...state,
      coupon: action.payload,
    }),
    clearBooking: () => initialState,
  },
});

export const { initBookingSession, toggleSeat, applyCoupon, clearBooking } =
  bookingSlice.actions;

export default bookingSlice.reducer;
