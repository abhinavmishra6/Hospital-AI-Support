export function generateSuggestion(message) {
  const text = message.toLowerCase();

  if (text.includes("appointment")) {
    return "You can book an appointment through the hospital portal or visit reception between 9 AM and 5 PM.";
  }

  if (text.includes("report")) {
    return "Your medical reports are usually uploaded within 24 hours. Please check the reports section.";
  }

  if (text.includes("billing")) {
    return "For billing related queries, please contact the billing department.";
  }

  if (text.includes("medicine")) {
    return "Please consult your doctor before making changes to your medication.";
  }

  return "Thank you for contacting the hospital. Our staff will assist you shortly.";
}