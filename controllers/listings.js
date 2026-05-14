// const Listing=require("../models/listing");

// module.exports.index = async (req, res) => {
//   let { category } = req.query;

//   let allListings;

//   if (category) {
//     allListings = await Listing.find({ category: category });
//   } else {
//     allListings = await Listing.find({});
//   }

//   return res.render("listings/index.ejs", { allListings, category });
// };

// module.exports.renderNewForm=(req,res)=>{
//     return res.render("listings/new.ejs");
// };

// module.exports.showListing=async(req,res)=>{
//     let {id}=req.params;
//     const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
//     if(!listing){
//         req.flash("error","Listing you requested for does not exist");
//        res.redirect("/listings");
//     }
//    res.render("listings/show",{listing});
// };

// module.exports.createListing = async (req, res, next) => {
//   try {
//     // if (!req.file) {
//     //   req.flash("error", "Image upload required");
//     //   return res.redirect("/listings/new");
//     // }

//     let url = req.file.path;
//     let filename = req.file.filename;

//     const newListing = new Listing(req.body.listing);
//     newListing.owner = req.user._id;
//     newListing.image = { url, filename };

//     await newListing.save();

//     req.flash("success", "New Listing Created!");
//    res.redirect("/listings");

//   } catch (err) {
//     next(err);
//   }
// };

// module.exports.renderEditForm=async(req,res)=>{
//     let {id}=req.params;
//     const listing = await Listing.findById(id);
//      if(!listing){
//         req.flash("error","Listing you requested for does not exist");
//         res.redirect("/listings");
//     }

//      let originalImageURL = listing.image.url;
//       originalImageURL=originalImageURL.replace("/upload","/upload/w_250,h_160");

//     res.render("listings/edit.ejs",{listing, originalImageURL});
// };

// module.exports.updateListing=async(req,res)=>{
//     let {id}=req.params;
//     let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});

//     if(typeof req.file != "undefined"){
//      let url=req.file.path;
//     let filename=req.file.filename;
//     listing.image={url,filename};
//     await listing.save();
//     }

//     req.flash("success","Listing Updated!");
//     res.redirect(`/listings/${id}`);
// };



// module.exports.filter = async (req, res, next) => {
//   let { id } = req.params;
//   let allListings = await Listing.find({ category: { $all: [id] } });
//   if (allListings.length != 0) {
//     res.locals.success = `Listings Filtered by ${id}!`;
//     res.render("listings/index.ejs", { allListings });
//   } else {
//     req.flash("error", `There is no any Listing for ${id}!`);
//     res.redirect("/listings");
//   }
// };

// module.exports.search = async (req, res) => {
//   if (input == "" || input == " " || !input || input == undefined) {
//     req.flash("error", "Please enter search query!");
//     res.redirect("/listings");
//   }

//   let input = req.query.q.trim().replace(/\s+/g, " ");
//   let data = input.split("");
//   let element = "";
//   let flag = false;
//   for (let index = 0; index < data.length; index++) {
//     if (index == 0 || flag) {
//       element = element + data[index].toUpperCase();
//     } else {
//       element = element + data[index].toLowerCase();
//     }
//     flag = data[index] == " ";
//   }

//   let allListings = await Listing.find({
//     title: { $regex: element, $options: "i" },
//   });
//   if (allListings.length != 0) {
//     res.locals.success = "Listings searched by Title!";
//     res.render("listings/index.ejs", { allListings });
//     return;
//   }

//   if (allListings.length == 0) {
//     allListings = await Listing.find({
//       category: { $regex: element, $options: "i" },
//     }).sort({ _id: -1 });
//     if (allListings.length != 0) {
//       res.locals.success = "Listings searched by Category!";
//       res.render("listings/index.ejs", { allListings });
//       return;
//     }
//   }
//   if (allListings.length == 0) {
//     allListings = await Listing.find({
//       country: { $regex: element, $options: "i" },
//     }).sort({ _id: -1 });
//     if (allListings.length != 0) {
//       res.locals.success = "Listings searched by Country!";
//       res.render("listings/index.ejs", { allListings });
//       return;
//     }
//   }

//   if (allListings.length == 0) {
//     allListings = await Listing.find({
//       location: { $regex: element, $options: "i" },
//     }).sort({ _id: -1 });
//     if (allListings.length != 0) {
//       res.locals.success = "Listings searched by Location!";
//       res.render("listings/index.ejs", { allListings });
//       return;
//     }
//   }

//   const intValue = parseInt(element, 10);
//   const intDec = Number.isInteger(intValue);

//   if (allListings.length == 0 && intDec) {
//     allListings = await Listing.find({ price: { $lte: element } }).sort({
//       price: 1,
//     });
//     if (allListings.length != 0) {
//       res.locals.success = `Listings searched by price less than Rs ${element}!`;
//       res.render("listings/index.ejs", { allListings });
//       return;
//     }
//   }
//   if (allListings.length == 0) {
//     req.flash("error", "No listings found based on your search!");
//     res.redirect("/listings");
//   }
// };


// module.exports.destroyListing=async(req,res)=>{
//     let {id}=req.params;
//     let deletedListing =await Listing.findByIdAndDelete(id);
//     console.log(deletedListing);
//     req.flash("success","Listing Deleted!");
//     res.redirect("/listings");
// };



// module.exports.reserveListing = async (req, res) => {
//   let { id } = req.params;
//   req.flash("success", "Reservation Details sent to your Email!");
//   res.redirect(`/listings/${id}`);
// };




const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
  let { category } = req.query;

  let allListings;

  if (category) {
    allListings = await Listing.find({ category: category });
  } else {
    allListings = await Listing.find({});
  }

  return res.render("listings/index.ejs", { allListings, category });
};

module.exports.renderNewForm = (req, res) => {
  return res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;

  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing you requested for does not exist");
    return res.redirect("/listings");
  }

  res.render("listings/show", { listing });
};

module.exports.createListing = async (req, res, next) => {
  try {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    // ✅ MULTIPLE IMAGES SUPPORT
    if (req.files && req.files.length > 0) {
      newListing.images = req.files.map((file) => ({
        url: file.path,
        filename: file.filename,
      }));
    }

    // ⚠️ fallback (agar old form se single image aaye)
    else if (req.file) {
      newListing.images = [
        {
          url: req.file.path,
          filename: req.file.filename,
        },
      ];
    }

    await newListing.save();

    req.flash("success", "New Listing Created!");
    console.log(req.files);
    // res.redirect("/listings");
      res.redirect(`/listings/${newListing._id}`);
  } catch (err) {
    next(err);
  }
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing you requested for does not exist");
    return res.redirect("/listings");
  }

  // ✅ first image preview
  let originalImageURL =
    listing.images && listing.images.length > 0
      ? listing.images[0].url
      : "";

  if (originalImageURL) {
    originalImageURL = originalImageURL.replace(
      "/upload",
      "/upload/w_250,h_160"
    );
  }

  res.render("listings/edit.ejs", { listing, originalImageURL });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findByIdAndUpdate(id, {
    ...req.body.listing,
  });

  // ✅ ADD NEW IMAGES (append, delete nahi karega old ko)
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map((file) => ({
      url: file.path,
      filename: file.filename,
    }));

    listing.images.push(...newImages);
    await listing.save();
  }

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.filter = async (req, res, next) => {
  let { id } = req.params;

  let allListings = await Listing.find({
    category: { $all: [id] },
  });

  if (allListings.length != 0) {
    res.locals.success = `Listings Filtered by ${id}!`;
    res.render("listings/index.ejs", { allListings });
  } else {
    req.flash("error", `There is no any Listing for ${id}!`);
    res.redirect("/listings");
  }
};

module.exports.search = async (req, res) => {
  let input = req.query.q;

  if (!input || input.trim() === "") {
    req.flash("error", "Please enter search query!");
    return res.redirect("/listings");
  }

  input = input.trim().replace(/\s+/g, " ");

  let allListings = await Listing.find({
    title: { $regex: input, $options: "i" },
  });

  if (allListings.length != 0) {
    res.locals.success = "Listings searched by Title!";
    return res.render("listings/index.ejs", { allListings });
  }

  allListings = await Listing.find({
    category: { $regex: input, $options: "i" },
  });

  if (allListings.length != 0) {
    res.locals.success = "Listings searched by Category!";
    return res.render("listings/index.ejs", { allListings });
  }

  allListings = await Listing.find({
    country: { $regex: input, $options: "i" },
  });

  if (allListings.length != 0) {
    res.locals.success = "Listings searched by Country!";
    return res.render("listings/index.ejs", { allListings });
  }

  allListings = await Listing.find({
    location: { $regex: input, $options: "i" },
  });

  if (allListings.length != 0) {
    res.locals.success = "Listings searched by Location!";
    return res.render("listings/index.ejs", { allListings });
  }

  const intValue = parseInt(input, 10);

  if (!isNaN(intValue)) {
    allListings = await Listing.find({
      price: { $lte: intValue },
    }).sort({ price: 1 });

    if (allListings.length != 0) {
      res.locals.success = `Listings under Rs ${intValue}!`;
      return res.render("listings/index.ejs", { allListings });
    }
  }

  req.flash("error", "No listings found based on your search!");
  res.redirect("/listings");
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;

  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};

module.exports.reserveListing = async (req, res) => {
  let { id } = req.params;

  req.flash("success", "Reservation Details sent to your Email!");
  res.redirect(`/listings/${id}`);
};