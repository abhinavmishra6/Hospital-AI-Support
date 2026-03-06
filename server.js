const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Keyword-based suggestions
const getSuggestion = (message) => {
  const text = message.toLowerCase();

  if (text.includes("appointment") || text.includes("book") || text.includes("schedule")) {
    return { reply: "You can book an appointment through our hospital portal or visit reception between 9 AM and 5 PM.", category: "Appointment", confidence: "90", guideline: "Check availability online" };
  }

  if (text.includes("report") || text.includes("result") || text.includes("test")) {
    return { reply: "Your medical reports are uploaded within 24-48 hours. Check the reports section.", category: "Reports", confidence: "90", guideline: "Check patient portal" };
  }

  if (text.includes("bill") || text.includes("payment") || text.includes("charge")) {
    return { reply: "For billing queries, contact our billing department at reception.", category: "Billing", confidence: "90", guideline: "Visit accounts department" };
  }

  if (text.includes("medicine") || text.includes("medication") || text.includes("prescription")) {
    return { reply: "Consult your doctor before changing medication. Our pharmacy is open 24/7.", category: "Medication", confidence: "90", guideline: "Consult doctor first" };
  }

  if (text.includes("emergency") || text.includes("urgent") || text.includes("critical")) {
    return { reply: "For emergencies, call our emergency helpline or go to Emergency Department immediately.", category: "Emergency", confidence: "95", guideline: "Call 102 for ambulance" };
  }

  if (text.includes("fever") || text.includes("temperature")) {
    return { reply: "Take fluids and rest. If fever persists above 101°F for 24+ hours, visit our OPD.", category: "Fever", confidence: "85", guideline: "Monitor temperature" };
  }

  if (text.includes("cold") || text.includes("cough") || text.includes("flu")) {
    return { reply: "Drink warm fluids and rest. Consult doctor if symptoms persist over a week.", category: "Cold", confidence: "85", guideline: "Rest and hydration" };
  }

  if (text.includes("pain") || text.includes("ache") || text.includes("headache")) {
    return { reply: "Please describe pain location and intensity. Visit OPD for examination.", category: "General", confidence: "80", guideline: "Medical examination needed" };
  }

  return { reply: "Thank you for contacting the hospital. Our staff will assist you shortly.", category: "General", confidence: "75", guideline: "Standard response" };
};

app.post("/suggest", (req, res) => {
  const { query } = req.body;
  const suggestion = getSuggestion(query || "");
  res.json(suggestion);
});

app.listen(3001, () => console.log("Server running on port 3001"));

