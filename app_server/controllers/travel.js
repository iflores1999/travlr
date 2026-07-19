const trips = require('../../data/trips.json');

const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        currentPage: req.path,
        trips: trips
    });
};

module.exports = {
    travel
};