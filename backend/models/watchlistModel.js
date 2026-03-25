import mongoose from 'mongoose';

const watchlistSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    coinId: {
      type: String,
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Watchlist = mongoose.model('Watchlist', watchlistSchema);

export default Watchlist;
