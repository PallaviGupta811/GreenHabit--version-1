const habits = [
  {
    id: 1,
    title: "Use a Reusable Water Bottle",
    description: "Carry a reusable bottle instead of buying single-use plastic bottles.",
    category: "Waste Management",
    difficulty: "Easy",
    points: 10,
    impact: {
      water: 0,
      co2: 0,
      plastic: 5,
    },
  },

  {
    id: 2,
    title: "Walk or Cycle",
    description: "Choose walking or cycling for short-distance travel.",
    category: "Transportation",
    difficulty: "Medium",
    points: 20,
    impact: {
      water: 0,
      co2: 3,
      plastic: 0,
    },
  },

  {
    id: 3,
    title: "Turn Off Unused Lights",
    description: "Reduce electricity consumption by switching off lights.",
    category: "Energy",
    difficulty: "Easy",
    points: 10,
    impact: {
      water: 5,
      co2: 1,
      plastic: 0,
    },
  },

  {
    id: 4,
    title: "Recycle Household Waste",
    description: "Separate recyclable materials from regular waste.",
    category: "Waste Management",
    difficulty: "Medium",
    points: 15,
    impact: {
      water: 0,
      co2: 2,
      plastic: 3,
    },
  },

  {
    id: 5,
    title: "Save Water",
    description: "Take shorter showers and avoid wasting water.",
    category: "Water Conservation",
    difficulty: "Easy",
    points: 15,
    impact: {
      water: 50,
      co2: 1,
      plastic: 0,
    },
  },

  {
    id: 6,
    title: "Avoid Single-Use Plastic",
    description: "Carry reusable bags, containers, and cutlery.",
    category: "Waste Management",
    difficulty: "Medium",
    points: 20,
    impact: {
      water: 0,
      co2: 4,
      plastic: 8,
    },
  },

  {
    id: 7,
    title: "Plant or Care for a Plant",
    description: "Grow or maintain plants to improve your surroundings.",
    category: "Nature",
    difficulty: "Medium",
    points: 25,
    impact: {
      water: 20,
      co2: 3,
      plastic: 0,
    },
  },

  {
    id: 8,
    title: "Use Public Transport",
    description: "Reduce emissions by choosing buses or trains over private vehicles.",
    category: "Transportation",
    difficulty: "Medium",
    points: 20,
    impact: {
      water: 0,
      co2: 5,
      plastic: 0,
    },
  },

  {
    id: 9,
    title: "Compost Organic Waste",
    description: "Turn kitchen waste into compost instead of sending it to landfills.",
    category: "Waste Management",
    difficulty: "Hard",
    points: 25,
    impact: {
      water: 10,
      co2: 4,
      plastic: 0,
    },
  },

  {
    id: 10,
    title: "Carry a Cloth Shopping Bag",
    description: "Replace disposable plastic bags with reusable cloth bags.",
    category: "Waste Management",
    difficulty: "Easy",
    points: 15,
    impact: {
      water: 0,
      co2: 1,
      plastic: 6,
    },
  },

  {
    id: 11,
    title: "Unplug Idle Electronics",
    description: "Reduce standby power consumption by unplugging devices.",
    category: "Energy",
    difficulty: "Easy",
    points: 15,
    impact: {
      water: 3,
      co2: 2,
      plastic: 0,
    },
  },

  {
    id: 12,
    title: "Use LED Bulbs",
    description: "Switch to energy-efficient LED lighting.",
    category: "Energy",
    difficulty: "Medium",
    points: 20,
    impact: {
      water: 8,
      co2: 3,
      plastic: 0,
    },
  },

  {
    id: 13,
    title: "Reduce Food Waste",
    description: "Plan meals and avoid throwing away edible food.",
    category: "Food",
    difficulty: "Medium",
    points: 20,
    impact: {
      water: 40,
      co2: 2,
      plastic: 0,
    },
  },

  {
    id: 14,
    title: "Use a Reusable Coffee Cup",
    description: "Carry your own reusable cup instead of disposable ones.",
    category: "Waste Management",
    difficulty: "Easy",
    points: 15,
    impact: {
      water: 0,
      co2: 1,
      plastic: 4,
    },
  },

  {
    id: 15,
    title: "Join a Community Clean-Up",
    description: "Participate in local clean-up drives to protect public spaces.",
    category: "Community",
    difficulty: "Hard",
    points: 30,
    impact: {
      water: 15,
      co2: 2,
      plastic: 10,
    },
  },
];

export default habits;