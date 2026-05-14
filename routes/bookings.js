const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");
const Listing = require("../models/listing");
const { isLoggedIn } = require("../middleware");

//  Create Booking
router.post("/:id", isLoggedIn, async (req, res) => {
  const { checkIn, checkOut, guests } = req.body;

  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    return res.send("Listing not found");
  }

  //  VALIDATION (important)
  if (new Date(checkOut) <= new Date(checkIn)) {
    return res.send("Invalid Dates: Check-out must be after Check-in");
  }

  const days =
    (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

  const totalPrice = days * listing.price * guests;

  const newBooking = new Booking({
    listing: listing._id,
    user: req.user._id,
    checkIn,
    checkOut,
    guests,
    totalPrice
  });

  await newBooking.save();

  res.redirect("/bookings");
});


//  User Bookings
router.get("/", isLoggedIn, async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate({
      path: "listing",
      select: "title location country images image price"
    });

  res.render("bookings/index", { bookings });
});

module.exports = router;