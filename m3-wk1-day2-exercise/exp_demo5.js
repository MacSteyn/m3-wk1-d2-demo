var express = require('express');
var app = express();

app.get('/bookings/:bookingid', function (req, res) {
    res.send("Booking ID is: " + req.params.bookingid);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
