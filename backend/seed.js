const mongoose = require('mongoose');
require('dotenv').config();
const Kebele = require('./models/Kebele'); // Path ትክክል መሆኑን አረጋግጪ

const seedDB = async () => {
  try {
    // ከ MongoDB ጋር መገናኘት
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB... 🚀");

    // የቆየ ዳታ ካለ ማጽዳት
    await Kebele.deleteMany({});

    // የሙከራ ዳታዎች
    const kebeles = [
      {
        name: "Kebele 01",
        // ለጊዜው የራሳችንን Fake ID እንሰጠዋለን (SubCity ዳታቤዝ ላይ ባይኖርም እንዲያልፈው)
        sub_city_id: new mongoose.Types.ObjectId(), 
        population: 5000,
        waste_rate_per_person: 0.5,
        max_capacity_kg: 10000,
        rules: { 
          kebele_type: "RESIDENTIAL", 
          threshold_percent: 80,
          area_importance_weight: 1 
        }
      },
      {
        name: "Kebele 02",
        sub_city_id: new mongoose.Types.ObjectId(),
        population: 3500,
        waste_rate_per_person: 0.6,
        max_capacity_kg: 8000,
        rules: { 
          kebele_type: "COMMERCIAL", 
          threshold_percent: 75,
          area_importance_weight: 2
        }
      },
      {
        name: "Kebele 03",
        sub_city_id: new mongoose.Types.ObjectId(),
        population: 4200,
        waste_rate_per_person: 0.4,
        max_capacity_kg: 12000,
        rules: { 
          kebele_type: "INDUSTRIAL", 
          threshold_percent: 90,
          area_importance_weight: 3
        }
      }
    ];

    // ዳታውን ማስገባት
    await Kebele.insertMany(kebeles);
    console.log("Data successfully seeded! ✅");
    
    process.exit();
  } catch (err) {
    console.error("Error seeding data:", err);
    process.exit(1);
  }
};

seedDB();