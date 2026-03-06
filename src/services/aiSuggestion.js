export function generateSuggestion(message) {
  const text = message.toLowerCase();
  let reply = "";
  let meta = { category: "General", confidence: "75", guideline: "Standard hospital guideline" };

  // Appointment related
  if (text.includes("appointment") || text.includes("book") || text.includes("schedule") || text.includes("visit")) {
    reply = "You can book an appointment through our hospital portal at any time, or visit our reception desk between 9 AM and 5 PM on weekdays. For urgent appointments, please call our helpline.";
    meta = { category: "Appointment", confidence: "90", guideline: "Check portal or visit reception" };
  }
  // Report related
  else if (text.includes("report") || text.includes("result") || text.includes("test") || text.includes("lab")) {
    reply = "Your medical reports are usually uploaded within 24-48 hours after the tests. Please check the reports section in your patient portal. For urgent reports, please contact the laboratory directly.";
    meta = { category: "Reports", confidence: "90", guideline: "Check patient portal in 24-48 hours" };
  }
  // Billing related
  else if (text.includes("bill") || text.includes("payment") || text.includes("charge") || text.includes("cost") || text.includes("insurance")) {
    reply = "For billing related queries, please contact our billing department at the reception or call our accounts team. You can also view your bills online through the patient portal.";
    meta = { category: "Billing", confidence: "90", guideline: "Contact billing department" };
  }
  // Medicine related
  else if (text.includes("medicine") || text.includes("medication") || text.includes("prescription") || text.includes("tablet") || text.includes("drug")) {
    reply = "Please consult your doctor before making any changes to your medication. You can collect medicines from our pharmacy which is open 24/7.";
    meta = { category: "Medication", confidence: "90", guideline: "Consult doctor before changes" };
  }
  // Emergency
  else if (text.includes("emergency") || text.includes("urgent") || text.includes("critical") || text.includes("accident") || text.includes("injury")) {
    reply = "For medical emergencies, please call our emergency helpline or go to our 24/7 Emergency Department immediately. Our ambulance service is available round the clock.";
    meta = { category: "Emergency", confidence: "95", guideline: "Call emergency helpline immediately" };
  }
  // Fever
  else if (text.includes("fever") || text.includes("temperature") || text.includes("high body temperature") || text.includes("febrile")) {
    reply = "For fever, please take plenty of fluids and rest. If fever persists above 101°F for more than 24 hours or is accompanied by other symptoms, please visit our outpatient department.";
    meta = { category: "Fever", confidence: "85", guideline: "Monitor temperature, rest and fluids" };
  }
  // Cold/Cough
  else if (text.includes("cold") || text.includes("cough") || text.includes("flu") || text.includes("sneeze") || text.includes("runny nose")) {
    reply = "For cold and cough, drink warm fluids and get adequate rest. If symptoms persist for more than a week or worsen, please consult our general physician.";
    meta = { category: "Cold", confidence: "85", guideline: "Rest, hydration, warm fluids" };
  }
  // Pain
  else if (text.includes("pain") || text.includes("ache") || text.includes("headache") || text.includes("stomach")) {
    reply = "Please describe the location and intensity of your pain. For persistent pain, we recommend visiting our outpatient department for a proper examination.";
    meta = { category: "Pain", confidence: "80", guideline: "Medical examination recommended" };
  }
  // Consultation
  else if (text.includes("doctor") || text.includes("consult") || text.includes("specialist") || text.includes("expert")) {
    reply = "You can book a consultation with our specialists through the hospital portal or by visiting the reception. Please specify your concern for appropriate specialist assignment.";
    meta = { category: "Consultation", confidence: "85", guideline: "Book via portal or reception" };
  }
  // Admission
  else if (text.includes("admit") || text.includes("admission") || text.includes("hospitalize") || text.includes("room") || text.includes("bed")) {
    reply = "For hospital admission, please bring your ID proof and previous medical records. Our admission desk is available 24/7. For emergency admissions, go to the Emergency Department.";
    meta = { category: "Admission", confidence: "90", guideline: "Bring ID and medical records" };
  }
  // Discharge
  else if (text.includes("discharge") || text.includes("leave") || text.includes("going home")) {
    reply = "Discharge process typically takes 2-4 hours. Please collect all medical documents and follow-up appointments before leaving. Our staff will guide you through the process.";
    meta = { category: "Discharge", confidence: "90", guideline: "Collect all documents before leaving" };
  }
  // Follow-up
  else if (text.includes("follow up") || text.includes("review") || text.includes("next visit")) {
    reply = "Please attend your follow-up appointment as scheduled. You can book your next visit through the portal or by calling our reception 2-3 days in advance.";
    meta = { category: "Follow-up", confidence: "85", guideline: "Book 2-3 days in advance" };
  }
  // Vaccination
  else if (text.includes("vaccine") || text.includes("vaccination") || text.includes("dose") || text.includes("immunization")) {
    reply = "Vaccinations are available at our immunization center. Please check our portal for available slots or walk in during working hours (9 AM - 5 PM).";
    meta = { category: "Vaccination", confidence: "90", guideline: "Check portal or walk in 9AM-5PM" };
  }
  // X-ray/Scan
  else if (text.includes("x-ray") || text.includes("scan") || text.includes("mri") || text.includes("ct") || text.includes("ultrasound")) {
    reply = "Imaging services are available from 8 AM to 8 PM. Please book an appointment through the portal or visit the radiology department with your doctor's prescription.";
    meta = { category: "Imaging", confidence: "90", guideline: "Book via portal with prescription" };
  }
  // Contact
  else if (text.includes("contact") || text.includes("phone") || text.includes("email") || text.includes("reach")) {
    reply = "You can reach us at: Emergency: 102, Helpline: 1800-XXX-XXXX, Email: info@hospital.com. Our reception is open 24/7.";
    meta = { category: "Contact", confidence: "95", guideline: "Emergency: 102, Helpline: 1800-XXX-XXXX" };
  }
  // Default response
  else {
    reply = "Thank you for contacting the hospital. Our staff will review your query and respond shortly. For urgent matters, please call our emergency helpline.";
    meta = { category: "General", confidence: "75", guideline: "Standard response" };
  }

  return { reply, meta };
}

