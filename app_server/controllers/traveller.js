module.exports.home = function (req, res) {
    res.render('traveller', {
        title: 'Travlr Getaways'
    });
};