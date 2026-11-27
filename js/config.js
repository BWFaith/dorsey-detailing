/* ===== EDIT THIS FILE ===== */
window.DD_CONFIG = {
  phone: "419-370-6066",
  ownerEmail: "YOUR_EMAIL@example.com", // owner copy of every quote goes here
  emailjs: {
    // free account at emailjs.com (see README)
    publicKey: "",
    serviceId: "",
    templateId: "",
  },
  // Prices come from the flyer. Edit here and the calculator updates everywhere.
  services: {
    exterior: {
      name: "Basic Exterior",
      price: 35,
      hours: "1.5 hrs",
    },
    interior: {
      name: "Basic Interior",
      price: 35,
      hours: "1.5 hrs",
    },
    special: {
      name: "Special",
      price: 75,
      hours: "2.5 - 3 hrs",
    },
    luxury: { name: "Luxury", price: 90, hours: "3 hrs" },
    baptism: {
      name: "Car Baptism",
      price: 110,
      hours: "4 - 4.5 hrs",
    },
  },
  vehicles: {
    sedan: ["Sedan / Coupe", 0],
    suv: ["SUV / Crossover", 15],
    truck: ["Truck", 25],
    van: ["Van", 25],
  },
};
