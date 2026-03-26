import Portfolio from '../models/portfolioModel.js';
import Watchlist from '../models/watchlistModel.js';

// @desc    Get user portfolio
// @route   GET /api/portfolio
// @access  Private
export const getPortfolio = async (req, res) => {
  const portfolio = await Portfolio.find({ user: req.user._id });
  res.json(portfolio);
};

// @desc    Add coin to portfolio
// @route   POST /api/portfolio
// @access  Private
export const addToPortfolio = async (req, res) => {
  const { coinId, symbol, amount, buyPrice } = req.body;

  const portfolioItem = new Portfolio({
    user: req.user._id,
    coinId,
    symbol,
    amount,
    buyPrice,
  });

  const createdItem = await portfolioItem.save();
  res.status(201).json(createdItem);
};

// @desc    Delete coin from portfolio
// @route   DELETE /api/portfolio/:id
// @access  Private
export const removeFromPortfolio = async (req, res) => {
  const item = await Portfolio.findById(req.params.id);

  if (item && item.user.toString() === req.user._id.toString()) {
    await item.deleteOne();
    res.json({ message: 'Item removed from portfolio' });
  } else {
    res.status(404).json({ message: 'Item not found or unauthorized' });
  }
};

// @desc    Get user watchlist
// @route   GET /api/portfolio/watchlist
// @access  Private
export const getWatchlist = async (req, res) => {
  const watchlist = await Watchlist.find({ user: req.user._id });
  res.json(watchlist);
};

// @desc    Add coin to watchlist
// @route   POST /api/portfolio/watchlist
// @access  Private
export const addToWatchlist = async (req, res) => {
  const { coinId, symbol } = req.body;

  const alreadyExists = await Watchlist.findOne({ user: req.user._id, coinId });

  if (alreadyExists) {
    res.status(400).json({ message: 'Coin already in watchlist' });
    return;
  }

  const watchlistItem = new Watchlist({
    user: req.user._id,
    coinId,
    symbol,
  });

  const createdItem = await watchlistItem.save();
  res.status(201).json(createdItem);
};

// @desc    Remove coin from watchlist
// @route   DELETE /api/portfolio/watchlist/:id
// @access  Private
// NOTE: :id parameter here refers to the actual coinId (e.g. 'bitcoin'), not the Watchlist doc _id
export const removeFromWatchlist = async (req, res) => {
  const coinIdToRemove = req.params.id;
  const item = await Watchlist.findOne({ user: req.user._id, coinId: coinIdToRemove });

  if (item) {
    await item.deleteOne();
    res.json({ message: 'Coin removed from watchlist' });
  } else {
    res.status(404).json({ message: 'Watchlist item not found' });
  }
};
