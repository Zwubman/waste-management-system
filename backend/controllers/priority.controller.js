//  import the priority service from the services
const priorityService = require("../services/priority.service");
//  this the controller function to calculate the priority of the kebeles in a given sub-city
async function calculatePriorities(req, res) {
  try {
    const { sub_city_id } = req.params;
    console.log(sub_city_id);
    const kebeles = await priorityService.getPriorityData(sub_city_id);

    const prioritizedList = kebeles
      .map((k) => {
        // 1. Calculate Days Since Last Collection
        const lastDate = new Date(k.last_collection_date);
        const today = new Date();
        const diffTime = Math.abs(today - lastDate);
        const daysSince = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // 2. Current Estimated Waste (Daily Rate * Days)
        const currentWaste = k.population * k.waste_rate_per_person * daysSince;
        const fillLevel = (currentWaste / k.max_capacity_kg) * 100;

        // 3. Instead of returning null, we set a flag
        const isAboveThreshold = fillLevel >= k.threshold_percent;

        // 4. Calculate Citizen Score (Requests vs Population)
        const citizenScore = (k.request_count / k.population) * 1000;

        // 5. Municipality Weight (Time Delay)
        let delayWeight = 0.3;
        if (daysSince > 7) delayWeight = 1.0;
        else if (daysSince > 5) delayWeight = 0.7;

        const totalMunWeight = delayWeight + k.area_importance_weight;

        // 6. FINAL PRIORITY SCORE
        const finalScore =
          fillLevel * 0.5 + citizenScore * 0.2 + totalMunWeight * 0.3;

        return {
          ...k,
          fillLevel: fillLevel.toFixed(1),
          priorityScore: finalScore.toFixed(2),
          daysSince,
          needsCollection: isAboveThreshold, // The "Status" flag
        };
      })
      .sort((a, b) => b.priorityScore - a.priorityScore); // Highest priority first
    console.log(prioritizedList);
    res.status(200).json(prioritizedList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { calculatePriorities };
