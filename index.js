const express = require("express");
const app = express();
const { initialDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");
const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
};

// MIDDLEWARE :
app.use(cors(corsOptions));
app.use(express.json());

initialDatabase();

// UPDATE ROUTE :
// [ 1 ]
async function updateHotel(hotelId, dataToUpdate) {
  try {
    const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {
      new: true,
    });
    return updatedHotel;
  } catch (error) {
    console.log("Error in updating hotel.");
  }
}

app.post("/hotels/:hotelId", async (req, res) => {
  try {
    const updatedHotel = await updateHotel(req.params.hotelId, req.body);
    if (updatedHotel) {
      res
        .status(200)
        .json({ message: "Hotel updated successfully.", hotel: updatedHotel });
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update Hotel." });
  }
});

// DELETE ROUTE :
// [ 1 ]
async function deleteHotel(hotelId) {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(hotelId);
    return deletedHotel;
  } catch (error) {
    console.log(error);
  }
}

app.delete("/hotels/:hotelId", async (req, res) => {
  try {
    const deletedHotel = await deleteHotel(req.params.hotelId);
    if (deletedHotel) {
      res
        .status(200)
        .json({ messaga: "Hotel deleted successfully.", hotel: deletedHotel });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete hotel." });
  }
});

// POST ROUTES :
// [ 1 ]
async function createHotel(newHotel) {
  try {
    const hotel = new Hotel(newHotel);
    const saveHotel = await hotel.save();
    return saveHotel;
  } catch (error) {
    throw error;
  }
}

app.post("/hotels", async (req, res) => {
  try {
    const savedHotel = await createHotel(req.body);
    res
      .status(201)
      .json({ message: "Restaurant added successfully.", hotel: savedHotel });
  } catch (error) {
    res.status(500).json({ error: "Failed to add restaurant." });
  }
});

// GET ROUTES :
// [ 1 ]
async function readAllHotels() {
  try {
    const allHotels = await Hotel.find();
    return allHotels;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels", async (req, res) => {
  try {
    const hotels = await readAllHotels();

    if (hotels.length != 0) {
      res.json(hotels);
    } else {
      res.status(404).json({ error: "No hotels found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch Hotels" });
  }
});

// [ 2 ]
async function readHotelByName(hotelName) {
  try {
    const hotelByName = await Hotel.findOne({ name: hotelName });
    return hotelByName;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/:hotelName", async (req, res) => {
  try {
    const hotel = await readHotelByName(req.params.hotelName);

    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch Hotel." });
  }
});

// [ 3 ]
async function readHotelByPhoneNumber(phoneNumber) {
  try {
    const hotelByPhoneNumber = await Hotel.findOne({
      phoneNumber: phoneNumber,
    });
    return hotelByPhoneNumber;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/directory/:phoneNumber", async (req, res) => {
  try {
    const hotel = await readHotelByPhoneNumber(req.params.phoneNumber);

    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel Not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hotel." });
  }
});

// [ 4 ]
async function readHotelsByRating(rating) {
  try {
    const hotelsByRating = await Hotel.find({ rating: rating });
    return hotelsByRating;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/rating/:hotelRating", async (req, res) => {
  try {
    const hotels = await readHotelsByRating(req.params.hotelRating);

    if (hotels.length != 0) {
      res.json(hotels);
    } else {
      res.status(404).json({ error: "No hotels found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hotels." });
  }
});

// [ 5 ]
async function readHotelsByCategory(category) {
  try {
    const hotelsByCategory = await Hotel.find({ category: category });
    return hotelsByCategory;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/category/:hotelCategory", async (req, res) => {
  try {
    const hotels = await readHotelsByCategory(req.params.hotelCategory);

    if (hotels.length != 0) {
      res.json(hotels);
    } else {
      res, statusbar(404).json({ error: "No hotels found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch Hotels." });
  }
});

// SERVER STARTER :
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
