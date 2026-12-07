const Event = require("./eventsModel");

const getEvents = async (req, res) => {
  try {

    const filterObject = {};

    // minPrice and maxPrice
    // $gte - greater than or equal to
    // $lte - less than or equal to

    // what if the user only enters one price query?
    // for example, they just give a minPrice, no maxPrice
    // how can we make that work?
    filterObject.price = {
      // if no minPrice, use 0
      // if no maxPrice, use Infinity
      $gte: req.query.minPrice || 0,
      $lte: req.query.maxPrice || Infinity
    }

    const events = await Event.find(filterObject);
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const newEvent = await Event.create(req.body);
    res.json(newEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEvents, createEvent };
