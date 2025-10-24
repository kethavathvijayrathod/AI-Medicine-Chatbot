// Medicine data (you can add more medicines here)
const medicineData = {
    "paracetamol": {
        "details": `
1. Name of the Medicine: Paracetamol
2. Description: Paracetamol is a commonly used medicine to relieve mild to moderate pain and reduce fever. It is safe for most people when taken in the correct dosage.

3. Dosage:
   - Adults: 500mg to 1000mg every 4-6 hours as needed, not exceeding 4000mg per day.
   - Children: Dosage is based on weight, typically 15mg per kg of body weight, every 4-6 hours. Consult a doctor for precise recommendations.

4. Side Effects: 
   - Nausea
   - Rash
   - Dizziness
   - In rare cases, liver damage if taken in high doses.

5. Drug Interactions: 
   - Avoid alcohol as it increases the risk of liver damage.
   - Be cautious when taking with other medications like Warfarin or Carbamazepine.

6. Precautions:
   - Do not take more than the recommended dose.
   - Consult a doctor if symptoms persist or worsen after 3 days.
   - Not recommended for individuals with severe liver disease.
        `,
        "image": "./images/paracetamol.jpg"
    },
    "ibuprofen": {
        "details": `
1. Name of the Medicine: Ibuprofen
2. Description: Ibuprofen is an anti-inflammatory drug used to reduce fever, pain, and swelling. It is commonly used for headaches, muscle pain, arthritis, and menstrual cramps.

3. Dosage:
   - Adults: 200-400 mg every 4-6 hours as needed, not exceeding 3200 mg per day.
   - Children: Consult a doctor for dosage based on weight and age.

4. Side Effects:
   - Stomach upset
   - Nausea
   - Dizziness
   - Rare cases of kidney damage

5. Drug Interactions:
   - Avoid taking with other NSAIDs or blood thinners without consulting a doctor.
   - Be cautious when taken with medications like Aspirin or certain antidepressants.

6. Precautions:
   - Take with food or milk to reduce stomach irritation.
   - Not recommended for individuals with severe kidney disease or stomach ulcers.
        `,
        "image": "./images/ibuprofen.jpg"
    },
    "aspirin": {
        "details": `
1. Name of the Medicine: Aspirin
2. Description: Aspirin is an anti-inflammatory and blood-thinning medication. It is used to reduce pain, fever, inflammation, and the risk of heart attacks and strokes in specific patients.

3. Dosage:
   - Adults: 50-325 mg daily for cardiovascular prevention, or 325-650 mg every 4-6 hours for pain relief. Do not exceed 4000 mg per day.
   - Children: Aspirin is generally not recommended for children due to the risk of Reye's syndrome.

4. Side Effects:
   - Stomach upset
   - Heartburn
   - Nausea
   - Rare cases of bleeding or ulcers

5. Drug Interactions:
   - Avoid taking with other blood-thinners like Warfarin without consulting a doctor.
   - Be cautious when combining with NSAIDs or alcohol.

6. Precautions:
   - Do not take if you have bleeding disorders or are allergic to NSAIDs.
   - Consult a doctor before use during pregnancy or breastfeeding.
        `,
        "image": "./images/aspirin.jpg"
    },
  "amoxicillin": {
  "details": `
    1: Name of the Medicine: Amoxicillin
    2: Description: Amoxicillin is a penicillin antibiotic used to treat bacterial infections like ear infections, throat infections, pneumonia, and urinary tract infections.
    3: Dosage: Adults: 500mg to 875mg every 8-12 hours, depending on the severity of the infection. Children: Dosage is based on body weight, typically 20-40mg per kg per day, divided into two or three doses.
    4: Side Effects: \n- Nausea\n- Vomiting\n- Diarrhea\n- Rash\n- Rarely, allergic reactions such as difficulty breathing or severe rash.
    5: Drug Interactions: \n- May interact with medications like allopurinol, oral contraceptives, and anticoagulants (e.g., Warfarin).\n- Inform your doctor of all medications you are taking.
    6: Precautions: \n- Do not use if allergic to penicillin or cephalosporin antibiotics.\n- Complete the full prescribed course, even if symptoms improve.\n- Consult a doctor if symptoms worsen or do not improve after a few days.
     `,
    "image": "./images/amoxicillin.jpg"
  },
  "cetirizine": {
  "details": `
    1: Name of the Medicine: Cetirizine
    2: Description: Cetirizine is an antihistamine used to relieve allergy symptoms such as runny nose, sneezing, itchy or watery eyes, and itching of the throat or nose. It is also used to treat chronic hives.
    3: Dosage: 
    - Adults: 10mg once daily. 
    - Children (6-12 years): 5mg to 10mg once daily, depending on symptoms and doctor's recommendation.
    - Children (2-6 years): 2.5mg to 5mg once daily.
    4: Side Effects: 
    - Drowsiness
    - Dry mouth
    - Fatigue
    - Stomach pain
    - Headache
    5: Drug Interactions: 
    - Avoid combining with sedatives or alcohol as it may increase drowsiness.
    - Be cautious when taken with other antihistamines or sleep-inducing medications.
    6: Precautions: 
    - Use with caution in individuals with liver or kidney issues.
    - Avoid activities requiring alertness if drowsiness occurs.
    - Consult a doctor before use during pregnancy or breastfeeding.
  `,
  "image": "./images/cetirizine.jpg"
},
  "adderall": {
  "details": `
    1: Name of the Medicine: Adderall
    2: Description: Adderall is a combination of amphetamine and dextroamphetamine, used to treat attention deficit hyperactivity disorder (ADHD) and narcolepsy. It works by altering certain natural substances in the brain to improve focus, attention, and impulse control.
    3: Dosage: 
       - ADHD: Adults: Typically, 5mg to 40mg daily, divided into two or three doses. Children: Dosage varies based on age and response, generally starting at 2.5mg to 10mg daily.
       - Narcolepsy: Dosages vary; consult your doctor for specifics.
    4: Side Effects: 
       - Insomnia
       - Loss of appetite
       - Weight loss
       - Dry mouth
       - Increased heart rate
       - Nervousness or anxiety
       - Rarely, serious side effects like high blood pressure or cardiac issues.
    5: Drug Interactions: 
       - May interact with MAO inhibitors, other stimulant medications, and certain antidepressants (e.g., SSRIs or SNRIs). 
       - Inform your doctor of all medications you are taking, including herbal supplements.
    6: Precautions: 
       - Not recommended for individuals with a history of heart problems, severe anxiety, or substance abuse. 
       - Use with caution in patients with a history of bipolar disorder or seizures. 
       - Do not abruptly stop Adderall without consulting a doctor, as it may cause withdrawal symptoms.
     `,
    "image": "./images/adderall.jpg"
  },
  "ativan": {
  "details": `
    1: Name of the Medicine: Ativan
    2: Description: Ativan (lorazepam) is a benzodiazepine used to treat anxiety disorders, insomnia, and seizure disorders. It works by enhancing the effect of GABA, a calming neurotransmitter in the brain.
    3: Dosage: Adults: 1mg to 3mg per day, divided into two or three doses, depending on the condition being treated. For insomnia, a single dose of 2mg to 4mg at bedtime is common. Dosage for children should be determined by a doctor.
    4: Side Effects: \n- Drowsiness\n- Dizziness\n- Weakness\n- Fatigue\n- Rarely, confusion, memory issues, or difficulty breathing.
    5: Drug Interactions: \n- May interact with alcohol, opioids, other sedatives, and medications like antihistamines or antidepressants.\n- Inform your doctor of all medications or supplements you are taking.
    6: Precautions: \n- Do not use if allergic to benzodiazepines.\n- Avoid alcohol or operating machinery while taking Ativan.\n- Long-term use may lead to dependence or withdrawal symptoms. Use as prescribed by a doctor.
     `,
    "image": "./images/ativan.jpg"
  },
  "amitriptyline": {
  "details": `
    1: Name of the Medicine: Amitriptyline
    2: Description: Amitriptyline is a tricyclic antidepressant used to treat symptoms of depression. It may also be prescribed for chronic pain, migraines, and certain sleep disorders.
    3: Dosage: Adults: Typically, 25-50mg per day initially, which may be increased up to 150-300mg per day, depending on the condition. Children: Not generally recommended for children under 12 years; dosage varies by condition if prescribed.
    4: Side Effects: \n- Dry mouth\n- Drowsiness\n- Dizziness\n- Constipation\n- Blurred vision\n- Weight gain\n- Rarely, serious effects like irregular heartbeat or mood changes.
    5: Drug Interactions: \n- May interact with monoamine oxidase inhibitors (MAOIs), other antidepressants, sedatives, anticholinergics, and medications affecting heart rhythm.\n- Inform your doctor of all medications and supplements you are taking.
    6: Precautions: \n- Avoid alcohol while taking this medication.\n- Use caution when driving or operating machinery as it may cause drowsiness.\n- Not suitable for individuals with recent heart attack history or severe liver disease.\n- Gradual dose adjustments are necessary when starting or discontinuing the medication.\n- Consult your doctor if you experience suicidal thoughts or significant mood changes.
  `,
  "image": "./images/amitriptyline.jpg"
},
  "atorvastatin": {
  "details": `
    1: Name of the Medicine: Atorvastatin
    2: Description: Atorvastatin is a statin medication used to lower bad cholesterol (LDL) and triglycerides while increasing good cholesterol (HDL) in the blood. It helps reduce the risk of heart attack, stroke, and other cardiovascular complications.
    3: Dosage: Adults: 10mg to 80mg once daily, depending on individual cholesterol levels and treatment goals. Children (10-17 years): 10mg to 20mg once daily for familial hypercholesterolemia.
    4: Side Effects: \n- Muscle pain or weakness\n- Nausea\n- Diarrhea\n- Headache\n- Rarely, liver dysfunction or severe muscle breakdown (rhabdomyolysis).
    5: Drug Interactions: \n- May interact with medications like certain antibiotics (e.g., clarithromycin), antifungals, and other cholesterol-lowering drugs (e.g., gemfibrozil).\n- Grapefruit or grapefruit juice can increase the risk of side effects.
    6: Precautions: \n- Do not use if allergic to statins or have active liver disease.\n- Regularly monitor liver function and lipid levels.\n- Consult a doctor if experiencing unexplained muscle pain, weakness, or dark urine.
     `,
    "image": "./images/atorvastatin.jpg"
  },
  "dextromethorphan": {
  "details": `
    1: Name of the Medicine: Dextromethorphan
    2: Description: Dextromethorphan is a cough suppressant commonly used to treat a dry, irritating cough. It works by reducing the activity in the brain that triggers the cough reflex.
    3: Dosage: Adults and children over 12: 10mg to 20mg every 4 hours, or 30mg every 6-8 hours, with a maximum of 120mg per day. Children: Dosage varies based on age and weight; consult a doctor for guidance.
    4: Side Effects: \n- Drowsiness\n- Dizziness\n- Nausea\n- Stomach upset\n- Rarely, hallucinations or confusion if taken in excessive doses.
    5: Drug Interactions: \n- May interact with monoamine oxidase inhibitors (MAOIs), certain antidepressants, and alcohol.\n- Inform your doctor of all medications you are taking.
    6: Precautions: \n- Do not use if allergic to dextromethorphan.\n- Avoid driving or operating heavy machinery if drowsiness occurs.\n- Do not exceed the recommended dosage, as misuse can cause serious side effects.
     `,
    "image": "./images/dextromethorphan.jpg"
  },
  "ranitidine": {
  "details": `
    1: Name of the Medicine: Ranitidine
    2: Description: Ranitidine is a histamine-2 blocker that reduces the production of stomach acid. It is commonly used to treat and prevent ulcers in the stomach and intestines, acid reflux, and conditions causing excessive stomach acid, such as Zollinger-Ellison syndrome.
    3: Dosage: 
    - Adults: 150mg twice daily or 300mg once daily, usually at bedtime. 
    - Children: Dosage is based on body weight, typically 2mg to 4mg per kg twice daily. Consult a doctor for accurate dosing.
    4: Side Effects: 
    - Headache
    - Constipation
    - Diarrhea
    - Nausea
    - Rarely, liver function abnormalities or allergic reactions.
    5: Drug Interactions: 
    - May interact with drugs like ketoconazole, atazanavir, and certain blood thinners (e.g., Warfarin).
    - Reduces the absorption of certain medications requiring stomach acid, like iron supplements or antifungals.
    6: Precautions: 
    - Avoid long-term use without medical advice as it may mask symptoms of serious conditions.
    - Not recommended for individuals with kidney or liver issues unless prescribed by a doctor.
    - Inform your doctor of any allergies or other medications you are taking.
  `,
  "image": "./images/ranitidine.jpg"
},
  "pantoprazole": {
  "details": `
    1: Name of the Medicine: Pantoprazole (Panta Seed Tablet)
    2: Description: Pantoprazole is a proton pump inhibitor (PPI) that decreases the amount of acid produced in the stomach. It is commonly used to treat acid reflux, gastroesophageal reflux disease (GERD), stomach ulcers, and conditions associated with excessive stomach acid like Zollinger-Ellison syndrome.
    3: Dosage: 
    - Adults: 20mg to 40mg once daily, typically taken before meals. For severe conditions, a doctor may recommend twice daily.
    - Children: Dosage varies by age and weight. Consult a doctor for accurate dosing.
    4: Side Effects: 
    - Headache
    - Nausea
    - Diarrhea
    - Stomach pain
    - Rarely, low magnesium levels or allergic reactions.
    5: Drug Interactions: 
    - May interact with medications like clopidogrel, methotrexate, and certain antifungals (e.g., ketoconazole, itraconazole).
    - Reduces the absorption of medications requiring stomach acid, such as iron supplements or calcium carbonate.
    6: Precautions: 
    - Long-term use may increase the risk of bone fractures and vitamin B12 deficiency.
    - Not recommended for individuals with severe liver disease unless advised by a doctor.
    - Take 30 to 60 minutes before meals for best results.
  `,
  "image": "./images/pantoprazole.jpg"
},
  "saredon": {
  "details": `
    1: Name of the Medicine: Saredon Tablet
    2: Description: Saredon is commonly used to treat pain, inflammation, and fever. It is often prescribed for conditions like arthritis, muscle pain, and postoperative pain. Its main active ingredient may vary, so consult a doctor or pharmacist for precise information.
    3: Dosage: 
    - Adults: Typically 1 to 2 tablets daily, depending on the severity of the condition. Follow the doctor’s prescription.
    - Children: Dosage depends on age and weight. Consult a doctor for accurate dosing.
    4: Side Effects: 
    - Nausea
    - Stomach pain
    - Dizziness
    - Rarely, allergic reactions or gastrointestinal bleeding with prolonged use.
    5: Drug Interactions: 
    - May interact with blood thinners (e.g., Warfarin), NSAIDs, or corticosteroids.
    - Inform your doctor about any medications you are currently taking, including supplements.
    6: Precautions: 
    - Avoid prolonged use without medical supervision, as it may cause kidney or liver issues.
    - Take with food or milk to reduce stomach irritation.
    - Not recommended for individuals with severe liver or kidney conditions unless advised by a doctor.
  `,
  "image": "./images/saredon.jpg"
},
  "hydrocortisone cream": {
  "details": `
    1: Name of the Medicine: Hydrocortisone Cream
    2: Description: Hydrocortisone cream is a corticosteroid used to reduce inflammation, redness, and itching caused by skin conditions like eczema, psoriasis, dermatitis, and insect bites.
    3: Dosage: Apply a thin layer to the affected area 1-4 times daily, as directed by a healthcare provider. Avoid using on broken or infected skin unless instructed by a doctor.
    4: Side Effects: 
    - Skin irritation or burning at the application site
    - Dryness or peeling of the skin
    - Prolonged use may cause skin thinning or discoloration
    - Rarely, allergic reactions such as severe itching or swelling
    5: Drug Interactions: 
    - May interact with other topical medications.
    - Inform your doctor about any medications or products you are using on the skin.
    6: Precautions: 
    - Do not use on the face or near the eyes unless prescribed.
    - Not suitable for long-term use or for children without medical advice.
    - Discontinue use and consult a doctor if the condition worsens or does not improve within a week.
  `,
  "image": "./images/hydrocortisone cream.jpg"
},
  "cyclopam": {
  "details": `
    1: Name of the Medicine: Cyclopam
    2: Description: Cyclopam is a combination medication containing Dicyclomine (an antispasmodic) and Paracetamol (an analgesic). It is used to treat abdominal pain, cramps, and spasms associated with conditions like irritable bowel syndrome or menstrual pain.
    3: Dosage: Adults: 1 tablet (Dicyclomine 20mg + Paracetamol 500mg) up to 3 times a day as needed, or as prescribed by the doctor. Children: Dosage depends on age and weight, typically prescribed by a pediatrician.
    4: Side Effects: 
    - Drowsiness
    - Dry mouth
    - Nausea
    - Constipation
    - Dizziness
    - Rarely, allergic reactions such as rash or swelling.
    5: Drug Interactions: 
    - May interact with medications like antihistamines, antidepressants, and other anticholinergic drugs.
    - Inform your doctor of all medications you are taking.
    6: Precautions: 
    - Avoid if allergic to Dicyclomine, Paracetamol, or similar medications.
    - Not recommended for long-term use or in patients with severe liver or kidney disease.
    - Use with caution in elderly patients and those with glaucoma or urinary retention.
    - Consult a doctor if symptoms persist or worsen.
     `,
    "image": "./images/cyclopam.jpg"
  },
  "glimepiride": {
  "details": `
    1: Name of the Medicine: Glimepiride Tablet
    2: Description: Glimepiride is an oral anti-diabetic medication used to control blood sugar levels in individuals with type 2 diabetes. It works by stimulating the pancreas to release insulin and increasing the body’s sensitivity to insulin.
    3: Dosage: 
    - Adults: Typically 1 mg to 4 mg once daily, with a maximum recommended dose of 8 mg per day. Take with breakfast or the first main meal of the day.
    - Children: Not typically prescribed for individuals under 18 years. Consult a doctor for alternatives.
    4: Side Effects: 
    - Hypoglycemia (low blood sugar)
    - Nausea
    - Dizziness
    - Headache
    - Weight gain
    - Rarely, allergic reactions such as skin rash or itching.
    5: Drug Interactions: 
    - May interact with other diabetes medications (e.g., insulin, metformin).
    - Increased risk of hypoglycemia when taken with NSAIDs, alcohol, or beta-blockers.
    - Reduced effectiveness when combined with certain diuretics or corticosteroids.
    6: Precautions: 
    - Monitor blood sugar levels regularly to avoid hypoglycemia or hyperglycemia.
    - Avoid alcohol as it may increase the risk of hypoglycemia.
    - Not recommended for individuals with severe liver or kidney disease.
    - Inform your doctor if you are pregnant, planning to become pregnant, or breastfeeding.
  `,
  "image": "./images/glimepiride.jpg"
},
  "stomach pain": {
  "details": `
    1: Name: Stomach Pain (Abdominal Pain)
    2: Description: Stomach pain refers to discomfort or pain in the abdominal region. It can vary in intensity, duration, and cause. The pain may be dull, sharp, crampy, or burning, depending on the underlying issue.
    3: Possible Causes: 
    - Indigestion
    - Gas and bloating
    - Food poisoning
    - Acid reflux or heartburn
    - Constipation
    - Gastritis or ulcers
    - Appendicitis (requires emergency attention)
    - Gallstones or kidney stones
    - Infections (e.g., stomach flu)
    - Irritable bowel syndrome (IBS)
    - Menstrual cramps (in women)
    4: Associated Symptoms:
    - Nausea or vomiting
    - Diarrhea or constipation
    - Fever
    - Bloating or gas
    - Loss of appetite
    - Blood in stool or vomit (seek emergency care)
    - Severe or persistent pain lasting more than a few hours
    5: Self-Care Tips:
    - Rest and avoid heavy physical activity.
    - Drink warm water or herbal teas (e.g., ginger, peppermint).
    - Use a hot water bottle or heating pad on the abdomen.
    - Avoid spicy, fatty, or acidic foods.
    - Over-the-counter antacids may help for acid reflux.
    - Stay hydrated, especially if experiencing diarrhea or vomiting.
    6: When to Seek Emergency Care:
    - Severe or worsening pain that doesn’t go away.
    - Pain accompanied by fever, chills, or sweating.
    - Difficulty breathing or chest pain.
    - Persistent vomiting or inability to keep liquids down.
    - Blood in stool, vomit, or urine.
    - Sudden sharp pain in the lower right abdomen (possible appendicitis).
    7: Precautions:
    - Do not self-medicate for severe or recurring stomach pain without consulting a doctor.
    - Avoid alcohol and smoking as they can irritate the stomach lining.
    - Avoid consuming food from unhygienic sources to prevent infections.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Overeating or eating too quickly.
    - Skipping meals or prolonged fasting.
    - High intake of spicy, greasy, or processed foods.
    - High stress levels or anxiety, which may worsen IBS or acid reflux.
    - Excessive use of painkillers like NSAIDs, which can harm the stomach lining.
  `,
  "image": "./images/stomach_pain.jpg"
},
  "fever": {
  "details": `
    1: Name: Fever (Pyrexia)
    2: Description: Fever is a temporary increase in body temperature, often due to an underlying condition like an infection. It is the body’s natural response to fight off pathogens and typically occurs above 38°C (100.4°F).
    3: Possible Causes: 
    - Viral or bacterial infections (e.g., flu, COVID-19, pneumonia)
    - Heat exhaustion
    - Inflammatory conditions (e.g., rheumatoid arthritis)
    - Side effects of medications or vaccines
    - Severe sunburn
    - Cancer (rarely, as in lymphoma)
    4: Associated Symptoms:
    - Sweating
    - Chills or shivering
    - Headache
    - Muscle aches
    - Weakness or fatigue
    - Loss of appetite
    - Dehydration
    5: Self-Care Tips:
    - Rest and avoid strenuous activities.
    - Drink plenty of fluids to stay hydrated.
    - Use over-the-counter fever reducers like paracetamol or ibuprofen (consult a doctor if necessary).
    - Use a cool, damp cloth on the forehead or take a lukewarm bath to reduce body temperature.
    - Wear lightweight and comfortable clothing.
    6: When to Seek Emergency Care:
    - Fever above 39.5°C (103°F) or persisting for more than 3 days.
    - Fever accompanied by severe headache, stiff neck, or confusion (signs of meningitis).
    - Difficulty breathing or chest pain.
    - Rash, persistent vomiting, or seizures.
    - In infants younger than 3 months with a fever above 38°C (100.4°F).
    7: Precautions:
    - Do not self-medicate with antibiotics without medical advice.
    - Avoid excessive physical exertion during a fever.
    - Monitor body temperature regularly using a thermometer.
    - Avoid alcohol and caffeine, as they can worsen dehydration.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Exposure to infected individuals during outbreaks.
    - Poor hygiene, which increases infection risk.
    - Overexposure to heat or sun without proper hydration.
    - Incomplete vaccination schedules, especially for preventable diseases.
  `,
  "image": "./images/fever.jpg"
},
  "headache": {
  "details": `
    1: Name: Headache (Cephalalgia)
    2: Description: Headache refers to pain or discomfort in the head, scalp, or neck. It can range from mild to severe and may be caused by various factors, including stress, medical conditions, or environmental triggers.
    3: Possible Causes: 
    - Tension or stress
    - Migraine
    - Sinus infections
    - Dehydration
    - Lack of sleep or irregular sleep patterns
    - Excessive screen time or eye strain
    - High blood pressure
    - Certain foods or drinks (e.g., caffeine, alcohol)
    - Head injuries
    - Serious conditions (e.g., meningitis, brain tumors – rare)
    4: Associated Symptoms:
    - Nausea or vomiting (common in migraines)
    - Sensitivity to light or sound
    - Pressure or tightness around the head (tension headache)
    - Pain behind the eyes or in the forehead (sinus headache)
    - Blurred vision or aura (in migraines)
    5: Self-Care Tips:
    - Rest in a quiet, dark room to reduce symptoms.
    - Stay hydrated by drinking plenty of water.
    - Apply a cold compress to the forehead for migraines or a warm compress for tension headaches.
    - Use over-the-counter pain relievers like paracetamol or ibuprofen (consult a doctor if unsure).
    - Practice relaxation techniques, such as deep breathing or yoga.
    - Limit screen time and take regular breaks.
    6: When to Seek Emergency Care:
    - Sudden, severe headache (worst headache of your life).
    - Headache accompanied by confusion, fainting, or seizures.
    - Vision changes or difficulty speaking.
    - Weakness or numbness on one side of the body.
    - Persistent headache after a head injury.
    - Stiff neck, fever, or sensitivity to light (may indicate meningitis).
    7: Precautions:
    - Avoid skipping meals, as low blood sugar can trigger headaches.
    - Limit caffeine and alcohol consumption.
    - Maintain a consistent sleep schedule.
    - Manage stress through mindfulness or relaxation techniques.
    - Avoid excessive use of painkillers, as this can lead to rebound headaches.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Irregular meal timings or fasting.
    - Poor posture, which can lead to tension headaches.
    - Exposure to bright lights, loud noises, or strong odors.
    - Excessive consumption of processed foods with additives like MSG.
    - Long periods of intense focus without breaks (e.g., studying or working).
  `,
  "image": "./images/headache.jpg"
},
  "cough": {
  "details": `
    1: Name: Cough
    2: Description: Coughing is a reflex action to clear the airways of mucus, irritants, or foreign particles. It can be acute (short-term) or chronic (long-term) and is a common symptom of various respiratory conditions.
    3: Possible Causes:
    - Viral infections (e.g., common cold, flu)
    - Bacterial infections (e.g., bronchitis, pneumonia)
    - Allergies (e.g., pollen, dust mites)
    - Asthma
    - Smoking or exposure to secondhand smoke
    - Gastroesophageal reflux disease (GERD)
    - Post-nasal drip (mucus dripping down the throat)
    - Air pollution or environmental irritants
    - Chronic obstructive pulmonary disease (COPD)
    - Medications (e.g., ACE inhibitors)
    4: Associated Symptoms:
    - Sore throat
    - Mucus production (clear, yellow, or green)
    - Shortness of breath
    - Chest tightness or pain
    - Wheezing or whistling sound when breathing
    - Fatigue
    5: Self-Care Tips:
    - Stay hydrated to help thin mucus.
    - Use honey or ginger in warm tea to soothe the throat.
    - Gargle with warm saltwater to relieve throat irritation.
    - Avoid smoking or exposure to smoke.
    - Use a humidifier to keep the air moist.
    - Take over-the-counter cough suppressants or expectorants (consult a doctor if unsure).
    - Rest and avoid strenuous activities.
    6: When to Seek Emergency Care:
    - Coughing up blood or unusual sputum.
    - Persistent cough lasting more than 3 weeks.
    - Severe shortness of breath or wheezing.
    - Chest pain or tightness.
    - Difficulty swallowing or speaking.
    - High fever (above 101.4°F or 38.5°C) with a cough.
    7: Precautions:
    - Avoid triggers like allergens or smoke.
    - Maintain a clean environment to reduce irritants.
    - Wash hands regularly to prevent infections.
    - Limit the use of over-the-counter cough medications without guidance.
    - Avoid lying flat if experiencing coughing due to GERD.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Exposure to cold, dry air.
    - Consumption of spicy or acidic foods (in cases of GERD).
    - Excessive coughing, which can lead to throat irritation or injury.
    - Talking loudly or shouting for extended periods.
    - Engaging in vigorous physical activity during a coughing episode.
  `,
  "image": "./images/cough.jpg"
},
  "fungus": {
  "details": `
    1: Name: Fungal Infection
    2: Description: Fungal infections are caused by fungi that thrive in warm, moist environments. These infections can affect the skin, nails, hair, or internal organs. Common fungal infections include athlete's foot, ringworm, and yeast infections.
    3: Possible Causes:
    - Poor hygiene or not keeping the skin dry
    - Weakened immune system (e.g., due to diabetes, HIV)
    - Close contact with infected individuals or animals
    - Humid or warm environments
    - Antibiotic use, which can disturb the natural balance of bacteria
    - Sharing personal items (e.g., towels, shoes)
    - Fungal spores in the air
    4: Associated Symptoms:
    - Red, itchy, or inflamed skin
    - Scaly or flaky patches of skin
    - Blisters or bumps
    - Discoloration or thickening of the nails
    - Vaginal itching or discharge (for yeast infections)
    - Pain or discomfort when touching the affected area
    5: Self-Care Tips:
    - Keep the affected area clean and dry.
    - Use antifungal creams or powders available over-the-counter.
    - Wear loose, breathable clothing and footwear to reduce moisture.
    - Avoid scratching the infected area to prevent spreading the infection.
    - Wash hands regularly, especially after touching the infected area.
    - Disinfect items like towels or bedding to avoid reinfection.
    6: When to Seek Emergency Care:
    - Severe pain or swelling in the affected area.
    - Fever or chills with signs of infection.
    - Worsening of symptoms despite using over-the-counter treatments.
    - Recurring or persistent infections in the same area.
    - Infections spreading to the bloodstream or internal organs (e.g., in immunocompromised individuals).
    7: Precautions:
    - Avoid sharing personal items with others.
    - Wear shoes in public places like swimming pools or locker rooms.
    - Maintain a healthy immune system by eating a balanced diet and exercising.
    - Avoid wearing tight clothing or shoes that can trap moisture.
    - Take prescribed medications as directed to treat fungal infections.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Prolonged moisture exposure (e.g., wearing sweaty socks for extended periods).
    - Use of antibiotics without medical supervision, which can disrupt the natural balance of bacteria.
    - Close contact with individuals or animals with fungal infections.
    - Frequent visits to places with high humidity, like saunas or public showers.
    - Poor foot hygiene or wearing non-breathable shoes.
  `,
  "image": "./images/fungus.jpg"
},
"dog bite": {
  "details": `
    1: Name: Dog Bite
    2: Description: A dog bite occurs when a dog bites a person, potentially leading to injury or infection. It can range from a minor scratch to more severe wounds. Dog bites are common but can carry risks, especially if the dog is unvaccinated.
    3: Possible Causes:
    - Provoking or startling the dog
    - The dog feeling threatened or scared
    - Lack of proper training or socialization in dogs
    - Aggressive behavior or territoriality in certain dog breeds
    - Stray or unvaccinated dogs
    4: Associated Symptoms:
    - Pain or swelling at the bite site
    - Redness or bruising around the wound
    - Bleeding or broken skin
    - Pus or discharge if the wound becomes infected
    - Fever or chills (in case of infection)
    5: Self-Care Tips:
    - Clean the wound immediately with soap and water.
    - Apply an antiseptic and cover the wound with a clean bandage.
    - Seek medical attention for deep or severe bites.
    - Keep the affected area elevated to reduce swelling.
    - Monitor for signs of infection, such as increased redness or warmth.
    6: When to Seek Emergency Care:
    - The wound is deep or the bleeding doesn't stop.
    - The dog that bit you was acting abnormally or showing signs of rabies.
    - You are unsure of the dog’s vaccination history (especially rabies).
    - You experience symptoms like fever, swelling, or red streaks spreading from the bite.
    7: Precautions:
    - Avoid approaching unfamiliar dogs, especially those showing signs of aggression.
    - Vaccinate pets against rabies and other diseases.
    - Ensure your dog is properly trained and socialized to reduce aggressive tendencies.
    - Report any stray or unvaccinated dogs to local authorities.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Provoking or teasing dogs.
    - Approaching dogs that are eating, sleeping, or caring for puppies.
    - Ignoring signs of anxiety or stress in dogs (e.g., growling, baring teeth).
  `,
  "image": "./images/dog bite.jpg"
},
  "snake bite": {
  "details": `
    1: Name: Snake Bite
    2: Description: A snake bite occurs when a snake uses its fangs to inject venom into a person’s skin. It can cause severe symptoms, including pain, swelling, and in some cases, life-threatening conditions. Immediate medical attention is critical.
    3: Possible Causes:
    - Walking barefoot in areas where snakes are common (e.g., forests, tall grass, or near water).
    - Disturbing or threatening a snake, causing it to bite in self-defense.
    - Handling or attempting to catch a snake without proper knowledge.
    4: Associated Symptoms:
    - Immediate pain at the bite site, which may spread.
    - Swelling, bruising, or discoloration at the bite area.
    - Nausea, vomiting, or dizziness.
    - Difficulty breathing or swallowing (in severe cases).
    - Rapid heartbeat or low blood pressure.
    - Signs of systemic poisoning, such as weakness, confusion, or paralysis.
    5: Self-Care Tips:
    - Remain as calm and still as possible to slow the spread of venom.
    - Avoid applying ice or tourniquets to the bite site.
    - Keep the bite site below the level of the heart to reduce venom flow.
    - Seek immediate medical attention, even if the snake is non-venomous.
    6: When to Seek Emergency Care:
    - Immediate medical care is required for all snake bites.
    - Severe symptoms like difficulty breathing, bleeding, or paralysis.
    - Bite from a venomous snake or if the species is unknown.
    - Swelling or pain that worsens rapidly.
    7: Precautions:
    - Wear protective clothing (e.g., boots) when walking in areas known for snakes.
    - Avoid handling or disturbing snakes.
    - Educate yourself on local venomous snake species and their characteristics.
    - Carry a first aid kit with a snake bite suction device if you're in a snake-prone area.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Walking in snake-prone areas without being alert.
    - Attempting to handle or provoke snakes.
    - Ignoring safety protocols when hiking or exploring wilderness areas.
  `,
  "image": "./images/snake bite.jpg"
},
  "vomiting": {
  "details": `
    1: Name: Vomiting
    2: Description: Vomiting is the forceful expulsion of stomach contents through the mouth. It can occur due to various causes such as infections, food poisoning, motion sickness, or underlying medical conditions.
    3: Possible Causes:
    - Gastrointestinal infections (e.g., viral, bacterial)
    - Food poisoning or food intolerances
    - Motion sickness or travel sickness
    - Pregnancy (morning sickness)
    - Migraine or severe headaches
    - Stress or anxiety
    - Overeating or consuming spoiled food
    - Certain medications (e.g., chemotherapy)
    - Underlying conditions (e.g., ulcers, gastritis)
    4: Associated Symptoms:
    - Nausea or queasiness before vomiting
    - Stomach cramps or discomfort
    - Sweating or dizziness
    - Loss of appetite or dehydration
    - Fever (if infection is the cause)
    5: Self-Care Tips:
    - Stay hydrated by sipping small amounts of water or electrolyte drinks.
    - Rest and avoid strong smells or foods that could trigger further vomiting.
    - Avoid solid food until vomiting subsides, then slowly reintroduce bland foods like toast or crackers.
    - Try anti-nausea medications or ginger tea to help reduce nausea.
    6: When to Seek Emergency Care:
    - Vomiting persists for more than 24 hours.
    - Signs of dehydration (dry mouth, dark urine, dizziness).
    - Vomiting blood or material that looks like coffee grounds.
    - Severe stomach pain or cramping.
    - If the vomiting is caused by a head injury or after recent surgery.
    7: Precautions:
    - Avoid consuming food or drinks that are known to trigger vomiting.
    - Take medications as prescribed and avoid self-medicating.
    - Avoid heavy meals or excessive alcohol consumption.
    - Take breaks and rest during travel if prone to motion sickness.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Eating contaminated or spoiled food.
    - Overeating or consuming large meals quickly.
    - Ignoring signs of nausea and continuing activities that may worsen symptoms.
    - Exposing yourself to strong odors or stress-inducing situations.
  `,
  "image": "./images/vomiting.jpg"
},
  "motions": {
  "details": `
    1: Name: Diarrhea (Motions)
    2: Description: Diarrhea refers to frequent, loose, or watery stools. It can be caused by infections, food intolerances, or digestive disorders. Diarrhea can lead to dehydration if not properly managed.
    3: Possible Causes:
    - Viral or bacterial infections (e.g., norovirus, E. coli)
    - Food poisoning or consumption of contaminated food
    - Food intolerances (e.g., lactose intolerance)
    - Stress or anxiety
    - Irritable bowel syndrome (IBS)
    - Certain medications (e.g., antibiotics)
    - Digestive disorders (e.g., Crohn's disease, celiac disease)
    4: Associated Symptoms:
    - Frequent loose or watery stools
    - Abdominal cramping or discomfort
    - Bloating or gassiness
    - Nausea or vomiting (in some cases)
    - Fever (if infection is present)
    - Dehydration (dry mouth, dark urine, dizziness)
    5: Self-Care Tips:
    - Drink plenty of fluids, especially oral rehydration solutions or electrolyte drinks.
    - Avoid caffeinated, alcoholic, or sugary beverages that can worsen dehydration.
    - Eat bland, easy-to-digest foods such as toast, rice, and bananas.
    - Rest and avoid any strenuous activities that may worsen symptoms.
    - Use over-the-counter medications (e.g., loperamide) for symptom relief, if necessary.
    6: When to Seek Emergency Care:
    - Diarrhea lasts more than 2 days or becomes severe.
    - Signs of dehydration, such as dizziness, dry mouth, or reduced urine output.
    - Blood or mucus in the stool.
    - Severe abdominal pain or cramping.
    - Fever exceeding 102°F (39°C).
    7: Precautions:
    - Wash hands frequently to avoid spreading infections.
    - Avoid consuming unclean or poorly cooked food.
    - Limit consumption of high-fat or spicy foods during diarrhea.
    - Follow proper food storage and hygiene practices.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Stressful or anxiety-inducing situations that may trigger IBS or functional diarrhea.
    - Consuming contaminated or spoiled food.
    - Ignoring symptoms of mild diarrhea that could lead to more severe dehydration.
  `,
  "image": "./images/motions.jpg"
},
  "heart attack": {
  "details": `
    1: Name: Heart Attack (Myocardial Infarction)
    2: Description: A heart attack occurs when the blood flow to a part of the heart muscle becomes blocked, leading to tissue damage. It is a medical emergency and can be life-threatening if not treated immediately.
    3: Possible Causes:
    - Blockage of coronary arteries due to fatty deposits (atherosclerosis)
    - Blood clots that form in the arteries
    - Spasms of the coronary arteries
    - High blood pressure or cholesterol levels
    - Smoking, poor diet, and lack of physical activity
    - Family history of heart disease
    - Stress and anxiety
    - Diabetes or obesity
    4: Associated Symptoms:
    - Chest pain or discomfort (pressure, tightness, or heaviness)
    - Pain radiating to the arms, back, neck, jaw, or stomach
    - Shortness of breath or difficulty breathing
    - Nausea, lightheadedness, or dizziness
    - Cold sweat or clammy skin
    - Fatigue or weakness
    5: Self-Care Tips:
    - Call emergency services immediately if you suspect a heart attack.
    - If you're not allergic to aspirin, chew one aspirin to help thin the blood (only if advised by a healthcare provider).
    - Stay calm and rest until medical help arrives.
    - Avoid exerting yourself or doing anything strenuous.
    6: When to Seek Emergency Care:
    - Chest pain or discomfort lasting more than a few minutes or coming in waves.
    - Severe shortness of breath, nausea, or dizziness.
    - Pain radiating to the left arm, back, or jaw.
    - If you experience any of the symptoms above, call emergency services immediately.
    7: Precautions:
    - Follow a heart-healthy diet, rich in fruits, vegetables, and whole grains.
    - Exercise regularly to improve cardiovascular health.
    - Avoid smoking and limit alcohol intake.
    - Manage stress and practice relaxation techniques.
    - Regularly check blood pressure, cholesterol, and blood sugar levels.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - High-fat or processed foods.
    - Chronic stress and lack of sleep.
    - Lack of physical activity.
    - Smoking and excessive alcohol consumption.
  `,
  "image": "./images/heart attack.jpg"
},
  "brain tumor": {
  "details": `
    1: Name: Brain Tumor
    2: Description: A brain tumor is an abnormal growth of cells within the brain or surrounding tissue. It can be benign (non-cancerous) or malignant (cancerous), and it can affect brain function, depending on its location.
    3: Possible Causes:
    - Genetic mutations or family history of brain tumors
    - Exposure to radiation or environmental toxins
    - Certain inherited genetic syndromes (e.g., neurofibromatosis)
    - Age, as brain tumors are more common in older adults
    - Weakened immune system or certain medical conditions
    4: Associated Symptoms:
    - Persistent headaches, often worsening in the morning or with coughing
    - Seizures or convulsions
    - Nausea or vomiting, especially in the morning
    - Vision problems, such as blurred vision or double vision
    - Difficulty speaking, walking, or balancing
    - Memory problems, confusion, or changes in personality
    - Weakness or numbness on one side of the body
    5: Self-Care Tips:
    - Monitor any persistent or worsening symptoms and consult a doctor.
    - Follow any treatment plan prescribed by a healthcare provider, including surgery, radiation, or chemotherapy if applicable.
    - Maintain a healthy lifestyle, focusing on nutrition and rest.
    6: When to Seek Emergency Care:
    - Sudden onset of severe headache or vision changes.
    - Difficulty speaking, walking, or breathing.
    - Sudden onset of seizures or loss of consciousness.
    - Severe confusion or behavioral changes that are not typical.
    7: Precautions:
    - Regular health check-ups, especially if there is a family history of brain tumors.
    - Avoid exposure to known environmental toxins or radiation.
    - Seek medical attention for persistent neurological symptoms.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Lack of proper sleep and chronic stress.
    - Exposure to harmful substances or environmental toxins.
    - Ignoring early warning signs like persistent headaches or vision changes.
  `,
  "image": "./images/brain tumor.jpg"
},
  "eye pain": {
  "details": `
    1: Name: Eye Pain
    2: Description: Eye pain can refer to discomfort, soreness, or sharp pain in or around the eye. It can be caused by various factors, including infections, eye strain, or underlying conditions.
    3: Possible Causes:
    - Eye strain or fatigue (from prolonged screen time or reading)
    - Dry eyes or lack of lubrication
    - Conjunctivitis (pink eye)
    - Foreign objects or particles in the eye
    - Glaucoma (increased pressure inside the eye)
    - Sinus infection or sinusitis
    - Eye infections (e.g., stye, blepharitis)
    - Trauma or injury to the eye
    - Corneal abrasions or ulcers
    4: Associated Symptoms:
    - Redness or swelling around the eye
    - Blurred vision or difficulty seeing clearly
    - Sensitivity to light (photophobia)
    - Watery eyes or discharge
    - Headache or facial pain
    - Feeling of something stuck in the eye
    5: Self-Care Tips:
    - Rest your eyes and avoid prolonged screen time.
    - Use artificial tears or lubricating eye drops if eyes feel dry.
    - Apply a warm compress to the eyes to relieve pain and reduce swelling.
    - Protect your eyes from bright lights by wearing sunglasses.
    - If you wear contact lenses, remove them and switch to glasses until the pain subsides.
    6: When to Seek Emergency Care:
    - Sudden, severe pain in the eye.
    - Vision loss or sudden changes in vision.
    - Persistent pain that does not improve with home remedies.
    - Pain following an eye injury or trauma.
    - Discharge from the eye that is green or yellow.
    7: Precautions:
    - Avoid rubbing your eyes to prevent further irritation or injury.
    - Take regular breaks when using digital devices (follow the 20-20-20 rule).
    - Wear protective eyewear when engaging in activities that may cause eye injury.
    - Keep your environment clean to avoid infections.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Prolonged screen time without breaks.
    - Exposure to smoke, dust, or other irritants.
    - Not wearing sunglasses in bright or sunny environments.
    - Poor hygiene, especially when handling contact lenses.
  `,
  "image": "./images/eye pain.jpg"
},
  "body pain": {
  "details": `
    1: Name: Body Pain
    2: Description: Body pain refers to discomfort, soreness, or aching throughout the body. It can range from mild to severe and may be caused by various factors, including muscle strain, inflammation, or infections.
    3: Possible Causes:
    - Muscle strain or overuse (e.g., from exercise or physical activity)
    - Infections (e.g., flu, cold, viral infections)
    - Fibromyalgia (chronic pain condition)
    - Arthritis or joint inflammation
    - Stress or anxiety
    - Poor posture or ergonomics
    - Dehydration or electrolyte imbalances
    - Autoimmune conditions (e.g., lupus)
    4: Associated Symptoms:
    - Soreness, stiffness, or aching muscles
    - Swelling or inflammation in the affected areas
    - Fatigue or weakness
    - Fever (infections or inflammatory conditions)
    - Tenderness in joints or muscles
    - Difficulty moving or performing normal activities
    5: Self-Care Tips:
    - Rest and avoid overexertion to allow muscles to recover.
    - Apply heat or cold packs to relieve muscle pain and reduce inflammation.
    - Stay hydrated to help reduce muscle cramping.
    - Practice gentle stretching or yoga to alleviate stiffness.
    - Over-the-counter pain relievers like ibuprofen or paracetamol can help relieve mild pain.
    6: When to Seek Emergency Care:
    - Severe, sudden body pain without an obvious cause.
    - Body pain accompanied by fever, fatigue, or weight loss (could be a sign of an infection or autoimmune disorder).
    - Pain after a fall or injury that may indicate fractures or internal damage.
    - Difficulty breathing, chest pain, or symptoms of a heart attack.
    7: Precautions:
    - Maintain good posture to prevent muscle strain or joint pain.
    - Warm up and cool down before and after exercise to avoid injury.
    - Manage stress and practice relaxation techniques to avoid muscle tension.
    - Stay active to prevent muscle stiffness, but avoid overexertion.
    8: Lifestyle and Behavioral Triggers to Avoid:
    - Prolonged periods of inactivity or sitting in one position.
    - Overtraining or pushing the body beyond its limits.
    - Exposure to cold or damp conditions without proper protection.
    - Ignoring signs of muscle strain or discomfort during physical activity.
  `,
  "image": "./images/body pain.jpg"
},
  "paracetamol in telugu": {
    "details": `
పారాసెటమాల్ ఒక సాధారణంగా ఉపయోగించే నొప్పి నివారణ మరియు జ్వరం తగ్గించే మందు. ఇది ఎక్కువగా వేడి తగ్గించడానికి మరియు నొప్పి ఉపశమనానికి ఉపయోగపడుతుంది. ఇది సాధారణంగా తలనొప్పి, పిరినెట్ నొప్పి, కండరాల నొప్పి, మరియు జ్వరం తగ్గించడానికి వాడబడుతుంది.

ఉపయోగాలు:

1. జ్వరం (Fever) తగ్గించడానికి.
2. తలనొప్పి, పక్షవాతం నొప్పి, కండరాల నొప్పి మరియు ముక్కు నొప్పి వంటి సాధారణ నొప్పులను తగ్గించడానికి.
3. శస్త్రచికిత్స తరువాత నొప్పిని ఉపశమనించడానికి.

విధానం:

పారాసెటమాల్ శరీరంలో ఉత్పత్తి అయ్యే "ప్రోస్టాగ్లాండిన్స్" అనే రసాయనాలను తగ్గించడం ద్వారా నొప్పిని మరియు వేడిని నియంత్రిస్తుంది. ఇది శరీరంలో ఎక్కువ వేడి ఉన్నప్పుడు వేడి స్థాయిలను తగ్గిస్తుంది.

మోతాదు:

సాధారణంగా వయోజనులు 500 మి.గ్రా - 1 గ్రాము (రోజుకు 4 గంటలకు 4-6 గంటల మధ్య) తీసుకోవచ్చు. 
పిల్లలకు, ఈ మందు మోతాదు వైద్యుని సూచన ఆధారంగా మాత్రమే ఇవ్వాలి.

జాగ్రత్తలు:

1. ఎక్కువ మోతాదు తీసుకోవడం వల్ల కాలేయకు హానికరంగా ఉండవచ్చు.
2. మద్యం (ఆల్కహాల్) తీసుకుంటే ఈ మందు ఉపయోగించకూడదు, ఎందుకంటే ఇది కాలేయంపై ప్రభావం చూపుతుంది.
3. గర్భిణీ మహిళలు మరియు పాలు పోషిస్తున్న మహిళలు ఈ మందును తీసుకోవడానికి ముందు వైద్యుని సంప్రదించాలి.
4. కాలేయ సంబంధిత సమస్యలు లేదా ఇతర ఆరోగ్య సమస్యలు ఉన్న వారు, ఈ మందును ఉపయోగించడానికి ముందు వైద్యుని సూచనలు తీసుకోవాలి.

దుష్ప్రభావాలు:

1. సాధారణ దుష్ప్రభావాలు: అలర్జీ రియాక్షన్స్, చర్మంపై దురద, వాంతులు.
2. జీర్ణ సమస్యలు: ఆమ్లపిత్తనం, పొత్తికడుపు నొప్పి.
3. అధిక మోతాదుతో: కాలేయంపై ప్రభావం, జీర్ణవ్యవస్థ సంబంధి ఇబ్బందులు, మెదడు సంబంధిత ప్రభావాలు.
4. అరుదుగా: శ్వాస తీసుకోవడంలో ఇబ్బంది, శరీర దురద.

మందుల పరస్పర చర్యలు:

1. మానిటరింగ్ చేయని విటమిన్ K, ఆంటికోయాగులెంట్స్, లేదా వాక్సినేషన్ పట్ల ఈ మందుతో పరస్పర చర్యలు ఉండవచ్చు.
2. అరికిపుల్, ఫినిటోయిన్ వంటి మానిటరింగ్ చేయని మందులతో పాటు తీసుకోవడం వల్ల పరిణామాలు మరియు ప్రభావాలు కలగవచ్చు.
3. ఆల్కహాల్ (మద్యం)తో మిళితం చేయడం వల్ల కాలేయంపై ప్రభావం పెరుగుతుంది, ఇది గంభీరమైన హానిని కలిగించే ప్రమాదం ఉంది.

ఈ మందును ఉపయోగించడంలో వైద్యుని సూచనలు మరియు పరస్పర చర్యలు తప్పక పాటించాలి.
    `,
    "image": "./images/paracetamol.jpg"
},
  "ibuprofen in telugu": {
    "details": `
ఇబుప్రోఫెన్ ఒక సాధారణంగా ఉపయోగించే నొప్పి నివారణ మరియు జ్వరం తగ్గించే మందు. ఇది ముఖ్యంగా తలనొప్పి, కండరాల నొప్పి, ఆర్థ్రైటిస్, మరియు ఇతర శరీర నొప్పులలో ఉపయోగించబడుతుంది. ఇది సాధారణంగా వేడి తగ్గించడానికి మరియు నొప్పిని ఉపశమనానికి ఉపయోగపడుతుంది.

ఉపయోగాలు:

1. జ్వరం (Fever) తగ్గించడానికి.
2. తలనొప్పి, కండరాల నొప్పి, నడుము నొప్పి, మరియు ఇతర సాధారణ నొప్పులను తగ్గించడానికి.
3. ఆర్థ్రైటిస్, గOUT మరియు ఇతర సంయోగ వ్యాధుల్లో నొప్పిని నియంత్రించడానికి.
4. పిరినెట్ నొప్పి, దంత నొప్పి, ముక్కు నొప్పి మరియు శస్త్రచికిత్స తరువాత నొప్పిని తగ్గించడానికి.

విధానం:

ఇబుప్రోఫెన్ శరీరంలో ఉత్పత్తి అయ్యే "ప్రోస్టాగ్లాండిన్స్" అనే రసాయనాలను తగ్గించడం ద్వారా నొప్పిని మరియు వేడిని నియంత్రిస్తుంది. ఇది ప్రోస్టాగ్లాండిన్స్ అనే రసాయనాల ఉత్పత్తిని అడ్డుకుంటుంది, ఇవి నొప్పి మరియు జ్వరం లక్షణాలకు కారణం అవుతాయి.

మోతాదు:

సాధారణంగా వయోజనులకు 200 - 400 మి.గ్రా (రోజుకు 3-4 మార్లు) తీసుకోవచ్చు. 
పిల్లలకు, ఈ మందు మోతాదు వైద్యుని సూచన ఆధారంగా మాత్రమే ఇవ్వాలి.

జాగ్రత్తలు:

1. ఈ మందును ఎక్కువ మోతాదులో తీసుకోవడం వల్ల జీర్ణ సంబంధ సమస్యలు, కాలేయ హాని, గుండె సంబంధిత సమస్యలు ఏర్పడవచ్చు.
2. ఆల్కహాల్ (మద్యం) తీసుకునే వారు ఈ మందును ఉపయోగించకూడదు, ఎందుకంటే ఇది గుండె మరియు జీర్ణ వ్యవస్థపై దుష్ప్రభావాలను కలిగించే ప్రమాదం ఉంది.
3. గర్భిణీ మహిళలు, పాలు పోషిస్తున్న మహిళలు మరియు పిల్లలు ఈ మందును తీసుకోవడానికి ముందు వైద్యుని సంప్రదించాలి.
4. గుండె సంబంధి వ్యాధులు, కాలేయ సమస్యలు, మూత్రపిండ సంబంధిత సమస్యలు, లేదా హైపర్‌టెన్షన్ (రక్తపోటు) ఉన్న వ్యక్తులు ఈ మందును తీసుకోవడం మునుపటి వైద్యుని సూచనతో మాత్రమే జరగాలి.

దుష్ప్రభావాలు:

1. సాధారణ దుష్ప్రభావాలు: అంగంగోచలు, జలుబు, దద్దుర్లు, అలెర్జీ రియాక్షన్స్.
2. జీర్ణ సమస్యలు: వాంతులు, ఆమ్లపిత్తనం, జీర్ణం లేకపోవడం, అల్సర్లు.
3. రక్త ప్రసరణ సమస్యలు: అధిక రక్తపోటు, గుండెపోటు లేదా గుండె సంబంధిత సమస్యలు.
4. అరుదుగా: శ్వాస తీసుకోవడంలో ఇబ్బంది, అలెర్జీ అనుకుంటున్న శరీర దురదలు, కంటి లోటు.
5. అత్యధిక మోతాదులో: కాలేయ లేదా మూత్రపిండాలకు హాని, గుండెపోటు.

మందుల పరస్పర చర్యలు:

1. నాన్-స్టెరాయిడల్ యాంటీ-ఇన్ఫ్లమేటరీ డ్రగ్స్ (NSAIDs) తో కలిపి తీసుకోవడం వల్ల అవి దుష్ప్రభావాలను పెంచవచ్చు.
2. ఏడీడీ-ఆల్కలైన్, డైయూరెటిక్స్, ఎంజైమ్ ఇన్హిబిటర్లు వంటి ఇతర మందులతో సరియైన సమన్వయం లేదు, తద్వారా విపరీత ప్రభావాలు ఏర్పడవచ్చు.
3. గ్లుకోకోర్టికోయిడ్‌స్ లేదా ఇతర ప్రోస్టాగ్లాండిన్ ఇన్హిబిటర్లతో సహా తీసుకోవడం వల్ల వీటికి మధ్య పరస్పర చర్యలు ఉండవచ్చు.

ముఖ్యంగా, ఈ మందును ఉపయోగించే ముందు వైద్యుని సూచనలు తప్పక తీసుకోవాలి. మందుల పరస్పర చర్యలు, దుష్ప్రభావాలు, మరియు ఎలాంటి వైద్య సూచనలు అవసరమైతే, వాటి ఆధారంగా మోతాదు మరియు వాడకం మారవచ్చు.
    `,
    "image": "./images/ibuprofen.jpg"
},
  "aspirin in telugu": {
    "details": `
ఆస్పిరిన్ అనేది ప్రధానంగా నొప్పి ఉపశమనం, జ్వరం తగ్గించడం, మరియు రక్తం మరిగించడాన్ని అరికట్టడం కోసం ఉపయోగించబడే మందు. ఇది ఒక నాన్-స్టెరాయిడల్ యాంటీ-ఇన్ఫ్లమేటరీ డ్రగ్ (NSAID).

ఉపయోగాలు:

1. తలనొప్పి, కండరాల నొప్పి మరియు ఆర్థ్రిటిస్ వంటి నొప్పులను తగ్గించడానికి.
2. జ్వరం తగ్గించడానికి.
3. గుండెపోటు మరియు స్ట్రోక్ ను అరికట్టడానికి (తక్కువ మోతాదులో).
4. రక్తం మరిగించడాన్ని నియంత్రించడానికి (బ్లడ్ క్లాట్స్ అడ్డుకోవడానికి).

విధానం:

ఆస్పిరిన్ "ప్రోస్టాగ్లాండిన్స్" ఉత్పత్తిని తగ్గిస్తుంది, తద్వారా నొప్పిని, వేడిని మరియు వాపును తగ్గిస్తుంది. ఇది రక్తం పలచగా చేసి రక్తం మరిగించడాన్ని అరికడుతుంది.

మోతాదు:

1. సాధారణ నొప్పి మరియు జ్వరం కోసం: 300-600 మి.గ్రా ప్రతి 4-6 గంటలకు.
2. గుండె సంబంధిత ఉపయోగాల కోసం: తక్కువ మోతాదులో (75-100 మి.గ్రా) రోజుకు ఒకసారి.

జాగ్రత్తలు:

1. ఎక్కువ మోతాదులో తీసుకోవడం వల్ల గ్యాస్ట్రిక్ సమస్యలు, అల్సర్లు మరియు జీర్ణవ్యవస్థ సమస్యలు ఏర్పడవచ్చు.
2. రక్తం పలుచన మందులు (Blood Thinners) తీసుకునే వారు ఆస్పిరిన్ ఉపయోగించే ముందు డాక్టర్‌ను సంప్రదించాలి.
3. గర్భిణీ మహిళలు మరియు పాలు పోషిస్తున్న మహిళలు దీన్ని ఉపయోగించేందుకు ముందు వైద్యుని సూచన తీసుకోవాలి.

దుష్ప్రభావాలు:

1. జీర్ణ సమస్యలు, పొత్తికడుపు నొప్పి, మరియు రక్తస్రావం.
2. అరుదుగా: అలెర్జీ రియాక్షన్స్, వాంతులు, మరియు శ్వాస సమస్యలు.
3. అధిక మోతాదులో: రక్తస్రావం మరియు మూత్రపిండాలపై ప్రభావం.

మందుల పరస్పర చర్యలు:

1. ఇతర రక్తం పలుచన మందులతో కలిసి తీసుకోవడం వల్ల అధిక రక్తస్రావం ప్రమాదం ఉంటుంది.
2. NSAIDs లేదా అల్సర్ మందులతో కలిపి తీసుకోవడం ప్రమాదకరం.

    `,
    "image": "./images/aspirin.jpg"
},
  "amoxicillin in telugu": {
    "details": `
అమోక్సిసిలిన్ ఒక సాధారణంగా ఉపయోగించే యాంటీబయాటిక్, ఇది బ్యాక్టీరియా సంక్రమణలను (Infections) చికిత్స చేయడానికి ఉపయోగించబడుతుంది.

ఉపయోగాలు:

1. గోరువిప్పు (Sore throat), చెవినొప్పి, మరియు శ్వాసనాళ ఇన్ఫెక్షన్లు.
2. మూత్రపిండ ఇన్ఫెక్షన్లు మరియు చర్మ సంబంధిత ఇన్ఫెక్షన్లు.
3. ఆహారనాళం మరియు ఇతర బాక్టీరియా ఇన్ఫెక్షన్ల చికిత్స.

విధానం:

ఇది బ్యాక్టీరియా పెరుగుదలను అడ్డుకోవడం ద్వారా ఇన్ఫెక్షన్లను నియంత్రిస్తుంది.

మోతాదు:

1. సాధారణంగా 500 మి.గ్రా - 875 మి.గ్రా రోజుకు 2-3 సార్లు, 5-10 రోజులకు తీసుకుంటారు.
2. పిల్లలకు తగిన మోతాదు, శరీర బరువుపై ఆధారపడి వైద్యుని సూచనతో ఉంటుంది.

జాగ్రత్తలు:

1. మందు లాంటి ఇతర పెనిసిలిన్ గ్రూప్ మందులతో అలెర్జీ ఉన్నవారు దీన్ని ఉపయోగించకూడదు.
2. గర్భిణీ లేదా పాలు పోషిస్తున్న మహిళలు వైద్యుని సూచనలు తీసుకోవాలి.
3. చాలా ఎక్కువ మోతాదు తీసుకుంటే డయేరియా లేదా వాంతులు కావచ్చు.

దుష్ప్రభావాలు:

1. సాధారణంగా: డయేరియా, ఛాతీ నొప్పి, మరియు పొత్తికడుపు నొప్పి.
2. అరుదుగా: చర్మదద్దుర్లు లేదా అలెర్జీ రియాక్షన్స్.
3. అధిక మోతాదులో: లివర్ మరియు మూత్రపిండ సమస్యలు.

మందుల పరస్పర చర్యలు:

1. బర్త్ కంట్రోల్ పిల్స్ యొక్క ప్రభావాన్ని తగ్గించవచ్చు.
2. ఇతర యాంటీబయాటిక్స్ లేదా బ్లడ్ థిన్నర్స్ తో తీసుకోవడం ముందు వైద్యుని సంప్రదించండి.

    `,
    "image": "./images/amoxicillin.jpg"
},
  "cetirizine in telugu": {
    "details": `
సెటిరిజైన్ ఒక యాంటీహిస్టమైన్, ఇది ప్రధానంగా అలెర్జీ లక్షణాలను తగ్గించడానికి ఉపయోగించబడుతుంది.

ఉపయోగాలు:

1. అలెర్జీ కారణంగా వచ్చే దద్దుర్లు మరియు దురదను తగ్గించడానికి.
2. జలుబు, ముక్కు మూసుకుపోవడం మరియు కన్నీళ్ళు రావడం.
3. గడ్డి జ్వరానికి (Hay Fever) మరియు చర్మ అలెర్జీలకు.

విధానం:

సెటిరిజైన్ "హిస్టమైన్" అనే రసాయనాన్ని అడ్డుకోవడం ద్వారా అలెర్జీ లక్షణాలను నియంత్రిస్తుంది.

మోతాదు:

1. వయోజనులు: రోజుకు ఒకసారి 10 మి.గ్రా లేదా వైద్యుని సూచన మేరకు.
2. పిల్లలకు: తగిన మోతాదును వైద్యుని సూచన ఆధారంగా ఇవ్వాలి.

జాగ్రత్తలు:

1. గర్భిణీ మహిళలు మరియు పాలు పోషిస్తున్న మహిళలు వైద్యుని సూచన తీసుకోవాలి.
2. మందు తీసుకున్న తర్వాత నిద్రతో నడవడంలో జాగ్రత్త వహించాలి.
3. ఆల్కహాల్ తీసుకోవడం ఈ మందుతో మిళితం చేయకూడదు.

దుష్ప్రభావాలు:

1. సాధారణంగా: నిద్రమత్తు, పొట్ట ఉబ్బరం, మరియు నోరుటిప్పినట్లు అనిపించడం.
2. అరుదుగా: ఛాతీ నొప్పి మరియు గుండె చప్పుడు వేగవంతం కావడం.
3. అధిక మోతాదుతో: మెడతిప్పలేని పరిస్థితి.

మందుల పరస్పర చర్యలు:

1. ఇతర యాంటీహిస్టమైన్స్ లేదా నిద్రమత్తు కలిగించే మందులతో కలిపి తీసుకోకూడదు.
2. ఆల్కహాల్ తీసుకోవడం వల్ల మత్తు ప్రభావం ఎక్కువ కావచ్చు.

    `,
    "image": "./images/cetirizine.jpg"
},
  "adderall in telugu": {
    "details": `
అడెరాల్ అనేది అధిక శక్తిని మరియు ఆత్మవిశ్వాసాన్ని పెంచే మందు, ఇది అధికంగా ADHD (Attention Deficit Hyperactivity Disorder) మరియు నార్కోప్లెక్సీ చికిత్సలో ఉపయోగించబడుతుంది.

ఉపయోగాలు:

1. ADHD లక్షణాలను తగ్గించడం.
2. నిద్ర సమస్యలతో బాధపడే వారికి (నార్కోప్లెక్సీ) చికిత్స చేయడం.

విధానం:

ఇది మెదడులోని కొన్ని రసాయనాల ఉత్పత్తిని పెంచి మెదడు శక్తి మరియు శ్రద్ధను మెరుగుపరుస్తుంది.

మోతాదు:

1. వయోజనులు: 5-30 మి.గ్రా రోజుకు 1-3 సార్లు.
2. పిల్లలకు తగిన మోతాదు వైద్యుల సూచనతో ఇవ్వాలి.

జాగ్రత్తలు:

1. గుండె సంబంధిత వ్యాధులు, అధిక రక్తపోటు ఉన్నవారు ఈ మందును తీసుకునే ముందు వైద్యుని సంప్రదించాలి.
2. ఆల్కహాల్ మరియు క్యాఫైన్ తీసుకోవడం తగ్గించాలి.
3. గర్భిణీ మహిళలు మరియు పాలు పోషిస్తున్నవారు ఈ మందు తీసుకోవడానికి ముందు వైద్యుని సూచనలు తీసుకోవాలి.

దుష్ప్రభావాలు:

1. సాధారణంగా: నిద్రలేమి, ఆకలిరాకపోవడం, మరియు పొత్తికడుపు నొప్పి.
2. అరుదుగా: గుండె చప్పుడు వేగవంతం కావడం మరియు అధిక ఆందోళన.
3. అధిక మోతాదుతో: శరీరంపై తీవ్ర ప్రభావాలు.

మందుల పరస్పర చర్యలు:

1. నిద్ర మందులు, ఆంటీడిప్రెసెంట్స్, మరియు బ్లడ్ ప్రెజర్ మందులతో తీసుకోవడం ప్రమాదకరం.
2. ఆల్కహాల్ తీసుకోవడం మానండి, ఎందుకంటే ఇది ప్రతికూల ప్రభావాలను పెంచుతుంది.

    `,
    "image": "./images/adderall.jpg"
},
  "ativan in telugu": {
    "details": `
ఆటివాన్ (లొరాజిపామ్) అనేది బెన్జోడయాజిపిన్ గ్రూపులోని మందు, ఇది ప్రధానంగా ఆందోళన (Anxiety) మరియు నిద్రలేమి (Insomnia) చికిత్స కోసం ఉపయోగించబడుతుంది.

**ఉపయోగాలు**:
1. ఆందోళన తగ్గించడానికి.
2. నిద్ర సమస్యల చికిత్స కోసం.
3. శస్త్రచికిత్స ముందు టెన్షన్ తగ్గించడానికి.
4. గుండె సంబంధిత రుగ్మతల కారణంగా వచ్చే ఆందోళనల కోసం.

**విధానం**:
ఇది మెదడులోని గామా-అమినోబ్యూటిరిక్ ఆమ్ల (GABA) రసాయనాలను పెంచి శరీరాన్ని విశ్రాంతి చేసేందుకు సహాయం చేస్తుంది.

**మోతాదు**:
1. ఆందోళన కోసం: 1-3 మి.గ్రా రోజుకు 2-3 సార్లు.
2. నిద్రలేమి కోసం: పడుకునే ముందు 2 మి.గ్రా.

**జాగ్రత్తలు**:
1. ఎక్కువ మోతాదు తీసుకోవడం వ్యసనాన్ని కలిగించవచ్చు.
2. ఆల్కహాల్ తీసుకోవడం మానండి, ఇది ప్రతికూల ప్రభావాలను పెంచుతుంది.
3. గర్భిణీ మరియు పాలు పోషిస్తున్న మహిళలు వైద్యుడిని సంప్రదించాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: నిద్రమత్తు, అలసట, మరియు తల తిరగడం.
2. అరుదుగా: జ్ఞాపకశక్తి సమస్యలు మరియు ఏకాగ్రతలో తగ్గుదల.
3. అధిక మోతాదుతో: శ్వాస సమస్యలు.

**మందుల పరస్పర చర్యలు**:
1. నిద్ర మందులు, ఆల్కహాల్, మరియు ఆందోళన మందులతో కలిపి తీసుకోవడం ప్రమాదకరం.
2. ఇతర సెంట్రల్ నర్వస్ సిస్టమ్ (CNS) మందులతో తీసుకోవడం ముందు డాక్టర్‌ను సంప్రదించండి.
    `,
    "image": "./images/ativan.jpg"
},"amitriptyline in telugu": {
    "details": `
అమిట్రిప్టిలైన్ అనేది ట్రైసైక్లిక్ యాంటీడిప్రెసెంట్ (TCA), ఇది ముఖ్యంగా డిప్రెషన్ మరియు నిద్రలేమి చికిత్సలో ఉపయోగిస్తారు.

**ఉపయోగాలు**:
1. డిప్రెషన్ (Depression) చికిత్స కోసం.
2. నిద్రలేమి (Insomnia) తగ్గించడానికి.
3. తలనొప్పి మరియు నరాల నొప్పి తగ్గించడానికి.

**విధానం**:
ఇది మెదడులోని "సెరోటొనిన్" మరియు "నోర్‌ఎపినెఫ్రైన్" స్థాయులను పెంచి భావోద్వేగాలను నియంత్రిస్తుంది.

**మోతాదు**:
1. డిప్రెషన్ కోసం: రోజుకు 25-50 మి.గ్రా, గరిష్టంగా 150 మి.గ్రా.
2. నరాల నొప్పి కోసం: రోజుకు 10-50 మి.గ్రా.

**జాగ్రత్తలు**:
1. గర్భిణీ లేదా పాలు పోషిస్తున్న మహిళలు వైద్యుడిని సంప్రదించాలి.
2. ఆల్కహాల్ తీసుకోవడం మానండి.
3. గుండె సమస్యలు ఉన్నవారు ముందు వైద్యుడిని సంప్రదించాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: నిద్రమత్తు, పొట్ట ఉబ్బరం, మరియు పొడి నోరు.
2. అరుదుగా: బరువు పెరగడం, మూడ్ స్వింగ్‌లు.
3. అధిక మోతాదుతో: గుండె సంబంధిత సమస్యలు.

**మందుల పరస్పర చర్యలు**:
1. MAO inhibitors, ఆల్కహాల్, మరియు నిద్ర మందులతో కలిపి తీసుకోవడం ప్రమాదకరం.
2. బ్లడ్ ప్రెజర్ మందులతో తీసుకోవడం ముందు డాక్టర్‌ని సంప్రదించండి.
    `,
    "image": "./images/amitriptyline.jpg"
},
  "dextromethorphan in telugu": {
    "details": `
డెక్స్ట్రోమిథార్ఫాన్ అనేది తుమ్ము నివారిణి (Cough Suppressant), ఇది ప్రధానంగా తుమ్ము నియంత్రణ కోసం ఉపయోగించబడుతుంది.

**ఉపయోగాలు**:
1. పొడి తుమ్ము (Dry Cough) చికిత్స కోసం.
2. తుమ్ముతో అనేక నిద్రలేమి సమస్యలను తగ్గించడానికి.

**విధానం**:
ఇది మెదడులోని తుమ్ము నియంత్రణ కేంద్రంపై పనిచేసి తుమ్మును తగ్గిస్తుంది.

**మోతాదు**:
1. వయోజనులు: 10-20 మి.గ్రా ప్రతి 4-6 గంటలకు.
2. పిల్లలకు: తగిన మోతాదును వైద్యుని సూచనతో ఇవ్వాలి.

**జాగ్రత్తలు**:
1. 6 ఏళ్ల కంటే తక్కువ వయసున్న పిల్లలకు దీన్ని ఇవ్వకూడదు.
2. ఆల్కహాల్ లేదా నిద్ర మందులతో కలిపి తీసుకోకండి.
3. గర్భిణీ మరియు పాలు పోషిస్తున్నవారు వైద్యుని సూచనలు తీసుకోవాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: తల తిరగడం, అలసట, మరియు వాంతులు.
2. అరుదుగా: మూడ్ మార్పులు మరియు అలెర్జీ రియాక్షన్లు.
3. అధిక మోతాదుతో: శరీరపరమైన నెరాల సమస్యలు.

**మందుల పరస్పర చర్యలు**:
1. MAO inhibitors మరియు antidepressants తో తీసుకోవడం ప్రమాదకరం.
2. ఇతర తుమ్ము మందులతో కలిపి తీసుకోకండి.
    `,
    "image": "./images/dextromethorphan.jpg"
},
"ranitidine in telugu": {
    "details": `
రానిటిడైన్ అనేది హిస్టమైన్-2 రెసెప్టర్ అటాగనిస్ట్ (H2 blocker), ఇది ప్రధానంగా గ్యాస్ట్రిక్ సమస్యలను తగ్గించడానికి ఉపయోగిస్తారు.

**ఉపయోగాలు**:
1. గ్యాస్, గ్యాస్ట్రిక్ అల్సర్, మరియు హార్ట్‌బర్న్ తగ్గించడానికి.
2. ఆమ్లత వల్ల గుండెల్లో మండుటను (Acidity) తగ్గించడానికి.
3. జీర్ణ సమస్యల కోసం.

**విధానం**:
ఇది ఆమ్ల ఉత్పత్తిని తగ్గించడం ద్వారా జీర్ణ వ్యవస్థను ప్రశాంతం చేస్తుంది.

**మోతాదు**:
1. రోజుకు 150 మి.గ్రా - 300 మి.గ్రా రెండు సార్లు.
2. వైద్యుని సూచన ఆధారంగా తీసుకోవాలి.

**జాగ్రత్తలు**:
1. లివర్ సమస్యలున్నవారు రానిటిడైన్ ఉపయోగించేందుకు ముందు వైద్యుడిని సంప్రదించండి.
2. 12 వారాలకు మించి దీన్ని పొడిగించడం ప్రమాదకరం.
3. గర్భిణీ మరియు పాలు పోషిస్తున్నవారు డాక్టర్‌ను సంప్రదించాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: తలనొప్పి, మలబద్దకం, మరియు విరేచనాలు.
2. అరుదుగా: లివర్ ఫంక్షన్ లో మార్పులు.
3. అధిక మోతాదుతో: మైకాలు మరియు చర్మ దద్దుర్లు.

**మందుల పరస్పర చర్యలు**:
1. ఇతర ఆమ్లత మందులతో కలిపి తీసుకోకండి.
2. యాంటీబయాటిక్స్ మరియు ఆస్తమా మందులతో తీసుకోవడం ముందు డాక్టర్‌ను సంప్రదించండి.
    `,
    "image": "./images/ranitidine.jpg"
},
  "pantoprazole in telugu": {
    "details": `
పాంటోప్రజోల్ ఒక ప్రోటాన్ పంప్ ఇన్హిబిటర్ (PPI), ఇది ప్రధానంగా ఆమ్లత మరియు గ్యాస్ట్రిక్ సమస్యల చికిత్సలో ఉపయోగించబడుతుంది.

**ఉపయోగాలు**:
1. ఆమ్లత మరియు గ్యాస్ట్రిక్ సమస్యల తగ్గించడానికి.
2. గ్యాస్ట్రిక్ అల్సర్లు మరియు గర్డ్ (GERD) చికిత్సలో.
3. జీర్ణ సంబంధిత సమస్యలకు.

**విధానం**:
ఇది ఆమ్ల ఉత్పత్తిని నిరోధించి ఆమ్లతను తగ్గిస్తుంది.

**మోతాదు**:
1. వయోజనులు: రోజుకు 20-40 మి.గ్రా, ఉదయం ఒకసారి.
2. వైద్యుని సూచనతో మాత్రమే పొడిగించాలి.

**జాగ్రత్తలు**:
1. కాలేయ సమస్యలున్నవారు ఈ మందు తీసుకునే ముందు వైద్యుడిని సంప్రదించాలి.
2. గర్భిణీ మరియు పాలు పోషిస్తున్నవారు డాక్టర్‌ను సంప్రదించండి.
3. దీర్ఘకాలిక ఉపయోగం శరీరపరమైన సమస్యలను కలిగించవచ్చు.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: తలనొప్పి, నిద్రమత్తు, మరియు విరేచనాలు.
2. అరుదుగా: పొట్ట నొప్పి మరియు నరాల సమస్యలు.
3. అధిక మోతాదుతో: విటమిన్ B12 లోపం.

**మందుల పరస్పర చర్యలు**:
1. యాంటీబయాటిక్స్, బ్లడ్ థిన్నర్స్ తో తీసుకోవడం ముందు వైద్యుడిని సంప్రదించండి.
2. ఇతర గ్యాస్ట్రిక్ మందులతో కలిపి తీసుకోకండి.
    `,
    "image": "./images/pantoprazole.jpg"
},
  "saredon in telugu": {
    "details": `
సారెడాన్ అనేది నొప్పి నివారిణి మరియు జ్వరం తగ్గించే ఔషధం. ఇది సాధారణంగా తలనొప్పి, కండరాల నొప్పి మరియు శరీర నొప్పి కోసం ఉపయోగించబడుతుంది.

**ఉపయోగాలు**:
1. తలనొప్పి మరియు శరీర నొప్పి తగ్గించడానికి.
2. జ్వరం (Fever) కోసం.
3. మలబద్ధకం కారణమైన తలనొప్పుల కోసం.

**విధానం**:
ఇది నొప్పి సంకేతాలను బ్లాక్ చేయడం ద్వారా పనిచేస్తుంది మరియు శరీర ఉష్ణోగ్రతను తగ్గిస్తుంది.

**మోతాదు**:
1. వయోజనులు: 1-2 టాబ్లెట్‌లు రోజుకు గరిష్టంగా 3 సార్లు.
2. పిల్లలకు: వైద్యుని సూచన ఆధారంగా ఇవ్వాలి.

**జాగ్రత్తలు**:
1. కాలేయ సమస్యలు ఉన్నవారు ఈ మందు తీసుకునే ముందు వైద్యుడిని సంప్రదించాలి.
2. ఆల్కహాల్ తీసుకోవడం మానండి.
3. గర్భిణీ మహిళలు వైద్యుని సలహా తీసుకోవాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: మలబద్ధకం, తల తిరగడం.
2. అరుదుగా: చర్మంపై దద్దుర్లు, అలెర్జీలు.
3. అధిక మోతాదుతో: కాలేయానికి హాని.

**మందుల పరస్పర చర్యలు**:
1. ఇతర నొప్పి నివారిణి మందులతో కలిపి తీసుకోకండి.
2. బ్లడ్ థిన్నర్స్ (Anticoagulants) తో తీసుకునే ముందు వైద్యుడిని సంప్రదించండి.
    `,
    "image": "./images/saredon.jpg"
},
  "hydrocortisone cream in telugu": {
    "details": `
హైడ్రోకార్టిసోన్ క్రీమ్ ఒక స్టెరాయిడ్ ఆంటీ ఇన్ఫ్లమేటరీ క్రీమ్, ఇది చర్మ సంబంధిత అలెర్జీలు, దద్దుర్లు, మరియు చర్మశోథం చికిత్సలో ఉపయోగించబడుతుంది.

**ఉపయోగాలు**:
1. చర్మ దద్దుర్లు తగ్గించడానికి.
2. అలెర్జీ కారణంగా వచ్చే చర్మ ఎరుపు మరియు పొడిబారిన చర్మం కోసం.
3. పొయిజన్ ఐవి (Poison Ivy) మరియు చిన్న చిన్న దద్దుర్లు.

**విధానం**:
ఇది చర్మంపై ఇన్ఫ్లమేషన్‌ను తగ్గించి ఆందోళన తగ్గిస్తుంది.

**విధానం**:
1. బాధిత ప్రాంతంలో క్రీమ్‌ను రోజు 2-3 సార్లు అప్లై చేయాలి.
2. గరిష్టంగా 7 రోజుల వరకు ఉపయోగించాలి.

**జాగ్రత్తలు**:
1. చర్మ గాయాలు లేదా ఓపెన్ వౌండ్స్‌పై అప్లై చేయకండి.
2. పొడవుగా (దీర్ఘకాలిక) ఈ క్రీమ్‌ను ఉపయోగించకండి.
3. పిల్లలకు డాక్టర్ సలహా మేరకు మాత్రమే ఉపయోగించండి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: చర్మంలో కుళ్ళడం, అలర్జీలు.
2. అరుదుగా: చర్మంపై పుండ్లు.

**మందుల పరస్పర చర్యలు**:
1. ఇతర స్టెరాయిడ్ క్రీమ్‌లతో కలిపి ఉపయోగించకండి.
    `,
    "image": "./images/hydrocortisone.jpg"
},"cyclopam in telugu": {
    "details": `
సైక్లోపామ్ ఒక యాంటీ స్పాస్మోడిక్ మరియు నొప్పి నివారిణి. ఇది ప్రధానంగా కడుపు నొప్పి, నెలసరి నొప్పి, మరియు పేగు సమస్యల కోసం ఉపయోగిస్తారు.

**ఉపయోగాలు**:
1. కడుపు నొప్పి (Abdominal Pain).
2. నెలసరి నొప్పి (Menstrual Cramps).
3. ఇర్రిటబుల్ బావెల్ సిండ్రోమ్ (IBS).

**విధానం**:
ఇది కండరాల గజ్జలు (Spasms) తగ్గించి నొప్పిని ఉపశమనం చేస్తుంది.

**మోతాదు**:
1. వయోజనులు: రోజుకు 1-2 టాబ్లెట్‌లు, తినేవాటితో కలిపి.
2. పిల్లలకు: వైద్యుని సూచనతో మాత్రమే ఇవ్వాలి.

**జాగ్రత్తలు**:
1. గర్భిణీ మరియు పాలిచ్చే తల్లులు వైద్యుని సలహా తీసుకోవాలి.
2. ఊబకాయం లేదా హైపోటెన్షన్ ఉన్నవారు జాగ్రత్తగా ఉపయోగించాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: తల తిరగడం, పొడి నోరు.
2. అరుదుగా: మలబద్ధకం, గుండె వేగం పెరగడం.

**మందుల పరస్పర చర్యలు**:
1. నిద్ర మందులు లేదా ఇతర యాంటీ స్పాస్మోడిక్ మందులతో కలిపి తీసుకోవడం మానండి.
    `,
    "image": "./images/cyclopam.jpg"
},
  "glimepiride in telugu": {
    "details": `
గ్లిమిపిరైడ్ అనేది సల్ఫోనిల్యూరియా గ్రూపులోని మందు, ఇది రక్తంలో చక్కెర స్థాయిలను నియంత్రించడానికి ఉపయోగిస్తారు.

**ఉపయోగాలు**:
1. టైప్ 2 మధుమేహం (Type 2 Diabetes) చికిత్స.
2. ఇన్సులిన్ రోగనిరోధకతను తగ్గించడం.

**విధానం**:
ఇది పాంక్రియాస్ నుండి ఇన్సులిన్ ఉత్పత్తిని పెంచి రక్తంలో చక్కెరను తగ్గిస్తుంది.

**మోతాదు**:
1. రోజుకు ఒకసారి 1-2 మి.గ్రా టాబ్లెట్, డాక్టర్ సూచించిన విధంగా.

**జాగ్రత్తలు**:
1. హైపోగ్లైసీమియా (Low Blood Sugar) పరిస్థితిని నివారించడానికి డైట్ ప్లాన్ పాటించండి.
2. గర్భిణీ మరియు పాలిచ్చే తల్లులు వైద్యుడిని సంప్రదించాలి.
3. లివర్ మరియు కిడ్నీ సమస్యలున్నవారు జాగ్రత్తగా ఉపయోగించాలి.

**దుష్ప్రభావాలు**:
1. సాధారణంగా: తల తిరగడం, నిద్రలేమి.
2. అరుదుగా: బరువు పెరగడం మరియు చర్మ అలెర్జీలు.
3. అధిక మోతాదుతో: బీపీ తగ్గడం.

**మందుల పరస్పర చర్యలు**:
1. ఇన్సులిన్ మరియు ఇతర మధుమేహ మందులతో కలిపి తీసుకునే ముందు వైద్యుడిని సంప్రదించండి.
2. అల్కహాల్ మరియు కొన్ని యాంటీబయోటిక్స్‌తో తీసుకోవడం మానండి.
    `,
    "image": "./images/glimepiride.jpg"
},
  "stomach pain in telugu": { 
    "details": `
కడుపు నొప్పి (Stomach Pain) అనేది సాధారణ ఆరోగ్య సమస్య. ఇది చిన్నపాటి అసౌకర్యం నుండి తీవ్రమైన సమస్యలకు సంకేతం కావచ్చు. కడుపులో నొప్పి ఉన్నప్పుడే కారణాన్ని అర్థం చేసుకోవడం, తగిన చర్యలు తీసుకోవడం అవసరం.

### **వివరణ (Description):**
కడుపు నొప్పి అనేది నాభి చుట్టూ లేదా పొట్టలో ఏదైనా భాగంలో కనిపించవచ్చు. ఇది ఒక నిరంతర లేదా తాత్కాలిక నొప్పిగా ఉండవచ్చు.

---

### **సాధారణ కారణాలు (Common Causes):**
1. అజీర్తి (Indigestion).
2. గ్యాస్ లేదా పేగు కదలికలలో గజ్జలు (Gas or Bowel Spasms).
3. ఆహార విషపూరితం (Food Poisoning).
4. మలబద్ధకం (Constipation).
5. విరేచనాలు (Diarrhea).

---

### **సంభవించే కారణాలు (Possible Causes):**
1. ఆమ్లపిత్తం (Acidity).
2. మూత్రనాళ సమస్యలు (Urinary Tract Infection - UTI).
3. గ్యాస్ట్రిక్ అల్సర్లు (Gastric Ulcers).
4. పిత్తాశయ కణాల సమస్యలు (Gallstones).
5. ఆంత్రములో సమస్యలు (Irritable Bowel Syndrome - IBS).
6. శాస్త్రోక్త సమస్యలు లేదా ఏపెండిసైటిస్ (Appendicitis).

---

### **సంబంధిత లక్షణాలు (Associative Symptoms):**
1. వాంతులు (Vomiting).
2. మలబద్ధకం లేదా విరేచనాలు.
3. జ్వరం (Fever).
4. నాభి చుట్టూ లేదా కడుపులో ఉబ్బరం (Swelling or Bloating).
5. ఆకలి తగ్గడం (Loss of Appetite).

---

### **లైఫ్ సైకిల్ (Life Cycle):**
కడుపు నొప్పి తాత్కాలికమై, స్వల్పమయినదిగా ప్రారంభమవుతుంది. కొన్ని సందర్భాల్లో, ఇది ఆహారపు అలవాట్లు మార్చడం లేదా మందులతో తగ్గించవచ్చు. కానీ కొన్ని కారణాలు దీర్ఘకాలిక సమస్యలకు దారితీస్తాయి.

---

### **ప్రవర్తన (Behavior):**
1. ఎక్కువగా నిద్రించకపోవడం లేదా ఒత్తిడి ఉండడం కారణం కావచ్చు.
2. ఆహారపు అలవాట్లలో మార్పులు చేయడం వల్ల నొప్పి తగ్గవచ్చు.

---

### **ట్రిగర్స్ (Triggers):**
1. మసాలా లేదా మాంసాహార ఆహారం.
2. ఆల్కహాల్ లేదా కార్బొనేటెడ్ పానీయాలు.
3. ఆకలి లేకుండా తినడం లేదా ఎక్కువగా తినడం.

---

### **జాగ్రత్తలు (Precautions):**
1. సమయానికి తినడం.
2. అధిక మసాలా మరియు మైధా పదార్థాలు తగ్గించడం.
3. తగిన నీరు త్రాగడం.
4. నిద్ర మరియు విశ్రాంతి సమయానికి పాటించడం.

---

### **డాక్టర్‌ను సంప్రదించవలసిన సమయం (When to Consult Doctor):**
1. నొప్పి 24 గంటల కంటే ఎక్కువగా కొనసాగితే.
2. వాంతులు లేదా జ్వరం వస్తే.
3. రక్తం సంబంధిత సమస్యలు లేదా పేగు సమస్యలు ఉంటే.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. తేలికపాటి ఆహారం తీసుకోవడం (జీర్ణసమర్థమైన ఆహారం).
2. వేడి నీరు త్రాగడం.
3. తగినంత విశ్రాంతి తీసుకోవడం.

---

### **ఎమర్జెన్సీ నోటు (Emergency Note):**
తీవ్రమైన కడుపు నొప్పి, వాంతులు, రక్తవాంతులు లేదా తీవ్రమైన మలబద్ధకం ఉంటే వెంటనే డాక్టర్‌ను సంప్రదించండి. సమయానికి చికిత్స లభించకపోతే సమస్య తీవ్రమయ్యే అవకాశముంది.
    `,
    "image": "./images/stomach pain.jpg"  
},
  "fever in telugu": {
    "details": `
జ్వరం (Fever) అనేది శరీర ఉష్ణోగ్రత 37°C (98.6°F) కంటే ఎక్కువగా పెరగడం. ఇది సాధారణంగా శరీరంలో ఉన్న ఇన్ఫెక్షన్ లేదా వ్యాధికి ప్రతిస్పందనగా సంభవిస్తుంది.

### **వివరణ (Description):**
జ్వరం అనేది ఒక లక్షణం మాత్రమే. ఇది వైరల్ ఇన్ఫెక్షన్, బాక్టీరియా సంక్రమణ, లేదా ఇతర కారణాల ద్వారా ప్రేరేపించవచ్చు.

---

### **సాధారణ కారణాలు (Common Causes):**
1. సాధారణ జలుబు (Common Cold).
2. వైరల్ ఫీవర్ (Viral Fever).
3. ఆహారముల ద్వారా కలిగే వ్యాధులు (Foodborne Illness).
4. మలేరియా, డెంగ్యూ వంటి వ్యాధులు.

---

### **లక్షణాలు (Symptoms):**
1. శరీరం వేడిగా ఉండడం.
2. తలనొప్పి (Headache).
3. నీరసత (Fatigue).
4. జలదర మరియు చలితో నొప్పి.

---

### **జాగ్రత్తలు (Precautions):**
1. శరీరాన్ని చల్లగా ఉంచడం.
2. సరైన ఆహారం మరియు ద్రవపదార్థాలు తీసుకోవడం.
3. ఎక్కువ విశ్రాంతి తీసుకోవడం.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. 3 రోజుల కంటే ఎక్కువగా జ్వరం ఉంటే.
2. 39°C కంటే ఎక్కువ ఉష్ణోగ్రత.
3. వాంతులు, బలహీనత వంటి తీవ్రమైన లక్షణాలు.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. మందులు: పారాసెటమాల్ లేదా వైద్యుని సూచన.
2. వేడి నీటి పట్టీలు ఉపయోగించడం.

---

### **ఎమర్జెన్సీ నోటు (Emergency Note):**
తీవ్రమైన జ్వరం లేదా అపస్మారక పరిస్థితి ఉంటే, తక్షణ వైద్య సాయం పొందండి.
    `,
    "image": "./images/fever.jpg"
},
"headache in telugu": {
    "details": `
తలనొప్పి (Headache) అనేది సాధారణ ఆరోగ్య సమస్య. ఇది ఒత్తిడి, ఆందోళన, లేదా ఇతర అనారోగ్య కారకాలకు ప్రతిస్పందన కావచ్చు.

### **వివరణ (Description):**
తలనొప్పి అనేది తాత్కాలికమో, దీర్ఘకాలికమో ఉండవచ్చు. ఇది ఒక నిర్దిష్ట భాగంలో లేదా మొత్తం తలలో బాధ కలిగిస్తుంది.

---

### **సాధారణ కారణాలు (Common Causes):**
1. ఒత్తిడి (Stress).
2. నిద్రలేమి (Lack of Sleep).
3. మైగ్రేన్ (Migraine).
4. డీహైడ్రేషన్ (Dehydration).

---

### **లక్షణాలు (Symptoms):**
1. తల బరువుగా అనిపించడం.
2. నరాల నొప్పి (Nerve Pain).
3. కన్ను చుట్టూ బాధ.

---

### **జాగ్రత్తలు (Precautions):**
1. ఎక్కువ నీరు త్రాగడం.
2. కంప్యూటర్ ముందు ఎక్కువ సమయం గడపకపోవడం.
3. విశ్రాంతి అవసరం.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. 24 గంటల కంటే ఎక్కువ నొప్పి ఉంటే.
2. వాంతులు, కన్ను చుట్టూ నొప్పి.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. నొప్పి నివారణ మందులు.
2. మెడ మరియు తలకు మసాజ్ చేయడం.
    `,
    "image": "./images/headache.jpg"
},
  "cough in telugu": {
    "details": `
దగ్గు (Cough) అనేది శరీరంలోని ఇన్ఫెక్షన్ లేదా పర్యావరణ ప్రభావాలకు శ్వాసనాళాల స్పందన.

### **వివరణ (Description):**
దగ్గు పొడిగా లేదా చీవు కలిగించే విధంగా ఉండవచ్చు. ఇది వేరే వ్యాధుల సంకేతం కావచ్చు.

---

### **సాధారణ కారణాలు (Common Causes):**
1. జలుబు (Cold).
2. అలెర్జీలు (Allergies).
3. ఫ్లూ (Flu).
4. పొల్యూషన్ లేదా ధూళి.

---

### **లక్షణాలు (Symptoms):**
1. గొంతు పొడిగా అనిపించడం.
2. ఛాతిలో నొప్పి.
3. నిద్రలేమి.

---

### **జాగ్రత్తలు (Precautions):**
1. నీటిని తరచుగా త్రాగడం.
2. పొడి ప్రాంతాల్లో ఆర్ధ్రత ఉంచడం.
3. పొగాచూ లేదా పొగ పీల్చడం నివారించడం.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. 3 వారాలకు పైగా దగ్గు కొనసాగితే.
2. రక్తపు దగ్గు వస్తే.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. వేడి నీటి ఆవిరి పీల్చడం.
2. దగ్గు సిరప్ లేదా తేనె తీసుకోవడం.
    `,
    "image": "./images/cough.jpg"
},
  "snake bite in telugu": {
    "details": `
పాము కాటు (Snake Bite) అనేది అత్యవసర వైద్య పరిస్థితి. సరైన చికిత్స లేకుంటే ఇది ప్రాణాంతకమవుతుంది.

### **వివరణ (Description):**
పాము కాటు విషం కలిగిస్తే అది శరీరానికి తీవ్రమైన ప్రభావం చూపుతుంది.

---

### **లక్షణాలు (Symptoms):**
1. కాటు చుట్టూ నొప్పి మరియు ఊబకాయం.
2. వికారం మరియు వాంతులు.
3. శ్వాస సమస్యలు.

---

### **జాగ్రత్తలు (Precautions):**
1. కాటు చేసిన భాగాన్ని కదిలించకూడదు.
2. డాక్టర్‌ను వెంటనే సంప్రదించండి.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
విషం ఉంటే వెంటనే ఆసుపత్రికి వెళ్ళాలి.

---

### **సెల్ఫ్ కేర్ (Self Care):**
పాము కాటు వల్ల ఎలాంటి ప్రయత్నాలు చేయకూడదు. ఇది ప్రాణాపాయం.
    `,
    "image": "./images/snake bite.jpg"
},
  "dog bite in telugu": {
    "details": `
కుక్క కాటు (Dog Bite) అనేది సాధారణ సమస్య. ఇది తీవ్రమైన ఇన్ఫెక్షన్ లేదా రేబీస్ సంక్రమణకు దారితీస్తుంది.

---

### **లక్షణాలు (Symptoms):**
1. కాటు చుట్టూ వాపు.
2. జ్వరం మరియు దుర్వాసన.
3. రేబీస్‌కు సంబంధిత లక్షణాలు.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. కాటు లోతుగా ఉంటే.
2. రేబీస్ టీకా అవసరం.

---

### **జాగ్రత్తలు (Precautions):**
1. కాటు ప్రాంతాన్ని చన్నీటితో శుభ్రం చేయండి.
2. డాక్టర్ సలహా తీసుకోవాలి.
    `,
    "image": "./images/dog bite.jpg"
},
  "fungus in telugu": {
    "details": `
ఫంగస్ (Fungus) అనేది సాధారణంగా చర్మం, గోళ్లు, తలపై సమస్యలను కలిగిస్తుంది. ఇది తేమగా ఉన్న ప్రదేశాల్లో ఎక్కువగా కనిపిస్తుంది.

---

### **సాధారణ లక్షణాలు (Common Symptoms):**
1. చర్మంపై దద్దుర్లు (Rashes).
2. చర్మం ఎర్రగా మారడం (Redness).
3. కలకంగా ఉండే ప్రదేశాలు (Itchy Patches).

---

### **సాధారణ కారణాలు (Common Causes):**
1. చెమటతో తేమగా ఉండే ప్రదేశాలు.
2. సరైన శుభ్రత పాటించకపోవడం.
3. ఇన్ఫెక్షన్లు కలిగే ప్రాంతాలకు ప్రాచుర్యం.

---

### **జాగ్రత్తలు (Precautions):**
1. తేమను నివారించండి.
2. సౌమ్యమైన యాంటిఫంగల్ క్రీములు ఉపయోగించండి.
3. వ్యక్తిగత వస్త్రాలను క్రమంగా శుభ్రం చేయండి.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. చర్మం విస్తారంగా పగిలి, నొప్పిగా ఉంటే.
2. ఇంటి చికిత్సతో ఫంగస్ తగ్గకపోతే.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. యాంటిఫంగల్ సోప్స్ మరియు క్రీములు.
2. నిత్యం శుభ్రత.
    `,
    "image": "./images/fungus.jpg"
},
"vomiting in telugu": {
    "details": `
వాంతులు (Vomiting) అనేది శరీరంలోని అసౌకర్యానికి లేదా ఇన్ఫెక్షన్‌కు సంకేతం. 

---

### **సాధారణ కారణాలు (Common Causes):**
1. ఆహార విషపూరితం (Food Poisoning).
2. గ్యాస్ట్రోఎంటరైటిస్ (Gastroenteritis).
3. గర్భధారణలో ఉదయం వాంతులు (Morning Sickness).

---

### **లక్షణాలు (Symptoms):**
1. వికారం (Nausea).
2. శరీరం నీరసంగా అనిపించడం.
3. పేగు కదలికల సమస్యలు.

---

### **జాగ్రత్తలు (Precautions):**
1. తగినంత నీరు త్రాగడం.
2. ద్రవ పదార్థాలు ఎక్కువగా తీసుకోవడం.
3. మరుగుదొడ్ల శుభ్రతను పాటించడం.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. రక్తవాంతులు.
2. 24 గంటల కంటే ఎక్కువగా వాంతులు.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. నిమ్మరసం లేదా నిమ్మకాయ నీరు.
2. జింజర్ టీ లేదా ద్రవ ఆహారం.
    `,
    "image": "./images/vomiting.jpg"
},"motion in telugu": {
    "details": `
విరేచనాలు (Diarrhea) అనేది పేగు సమస్యల వల్ల సంభవిస్తుంది.

---

### **సాధారణ కారణాలు (Common Causes):**
1. ఆహార విషపూరితం.
2. ఇన్ఫెక్షన్లు.
3. ఆల్కహాల్ లేదా నూనె పదార్థాలు.

---

### **లక్షణాలు (Symptoms):**
1. ద్రవపదార్ధాల మలం.
2. నీరసత మరియు వికారం.
3. పొట్టలో నొప్పి.

---

### **జాగ్రత్తలు (Precautions):**
1. ఎక్కువ నీటిని త్రాగడం.
2. అజీర్తి కలిగించే ఆహారం తీసుకోవడం మానుకోండి.
3. హైడ్రేషన్ కోసం ORS తీసుకోండి.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. 3 రోజుల కంటే ఎక్కువగా విరేచనాలు.
2. మలంలో రక్తం.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. ORS ప్యాకెట్లు.
2. ద్రవ ఆహారం ఎక్కువగా తీసుకోవడం.
    `,
    "image": "./images/motion.jpg"
},
  "heart attack in telugu": {
    "details": `
హార్ట్ అటాక్ (Heart Attack) అనేది గుండెకు సరిపడిన రక్త ప్రసరణ లేకపోవడం వల్ల సంభవించే పరిస్థితి.

---

### **సాధారణ లక్షణాలు (Common Symptoms):**
1. ఛాతి నొప్పి.
2. చేతులు లేదా భుజం నొప్పి.
3. శ్వాస తీసుకోవడంలో ఇబ్బంది.

---

### **జాగ్రత్తలు (Precautions):**
1. ఆరోగ్యకరమైన జీవనశైలి.
2. ధూమపానం నివారణ.
3. రక్తపోటు నియంత్రణ.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. ఛాతి నొప్పి ఉంటే.
2. శ్వాసలో ఇబ్బంది.

---

### **సెల్ఫ్ కేర్ (Self Care):**
హార్ట్ అటాక్ సమయంలో తక్షణ వైద్య సాయం అవసరం.
    `,
    "image": "./images/heart attack.jpg"
},
  "brain tumor in telugu": {
    "details": `
మెదడు కణితి (Brain Tumor) అనేది మెదడులో అసాధారణ కణాల పెరుగుదల.

---

### **సాధారణ లక్షణాలు (Common Symptoms):**
1. తలనొప్పి.
2. మతిపోవడం.
3. జ్ఞాపకశక్తి సమస్యలు.

---

### **జాగ్రత్తలు (Precautions):**
1. ఆరోగ్యకరమైన జీవనశైలి.
2. వైద్యుని సూచనలు పాటించడం.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
మెదడు కణితికి సంబంధిత లక్షణాలు ఉంటే వెంటనే వైద్యుని సంప్రదించండి.
    `,
    "image": "./images/brain tumor.jpg"
},
  "eye pain in telugu": {
    "details": `
కన్ను నొప్పి (Eye Pain) అనేది సాధారణ సమస్య.

---

### **సాధారణ లక్షణాలు (Common Symptoms):**
1. కన్ను చుట్టూ వాపు.
2. దృష్టి మబ్బుగా ఉండడం.
3. కంటిలో నీరుగా రావడం.

---

### **జాగ్రత్తలు (Precautions):**
1. ఎక్కువ సమయం స్క్రీన్‌ల ముందు గడపవద్దు.
2. కనురెప్పలు తరచుగా మూసి విశ్రాంతి తీసుకోండి.

---

### **తక్షణ వైద్య సాయం అవసరమైనప్పుడు (When to Consult Doctor):**
1. తీవ్రమైన నొప్పి.
2. దృష్టి కోల్పోవడం.
    `,
    "image": "./images/eye pain.jpg"
},
"cancer in telugu": {
    "details": `
క్యాన్సర్ అనేది శరీరంలో కణాల అవిశ్రాంతమైన పెరుగుదల కారణంగా ఏర్పడే రోగం. ఇది శరీరంలో ఎలాంటి భాగాన్ని కూడా ప్రభావితం చేయగలదు మరియు చికిత్స చేయకపోతే ఇతర భాగాలకు వ్యాపించవచ్చు.

---

### **వివరణ (Description):**
క్యాన్సర్ అప్పుడు ఏర్పడుతుంది, శరీరంలో స్తంభించిన కణాల పెరుగుదల విరుద్ధంగా జరుగుతుంది, ఇది కణాల నియంత్రణ లేకుండా విభజన మరియు ట్యూమర్‌ల ఏర్పాటుకు దారితీస్తుంది. ఇది బైనైన్ (సాధారణ) లేదా మాలిగ్నంట్ (క్యాన్సరస్) కావచ్చు.

---

### **సాధారణ లక్షణాలు (Common Symptoms):**
1. శరీరంలోని ఎక్కడైనా గిట్టుగా ఉన్న వాపు లేదా గుట్టలు.
2. అప్రతిష్టితమైన బరువు తగ్గడం.
3. చిరునవ్వులు, శక్తి లేకపోవడం.
4. చర్మం రంగు లేదా వసిరుద్దలలో మార్పు.
5. ఏ ప్రాంతంలో గంభీరం నొప్పి లేకపోతే.

---

### **సాధారణ కారణాలు (Common Causes):**
1. జన్యు మార్పులు (Genetic Mutations).
2. పొగ తాగడం మరియు మద్యం సేవించడం.
3. కిరణాలు లేదా హానికరమైన రసాయనాలకు గురవడం.
4. వైరల్ ఇన్ఫెక్షన్లు (ఉదా: హెపటిటిస్ B/C, HPV).
5. అనారోగ్య ఆహార అలవాట్లు మరియు మధుమేహం.

---

### **సంబంధిత లక్షణాలు (Associative Symptoms):**
1. జ్వరం, రాత్రిపూట చెమటలు.
2. ఆకలి లేకపోవడం.
3. కీడులో, మూత్రంలో లేదా ఉబ్బటంలో రక్తం.
4. దారుణమైన దగ్గు లేదా శ్వాస తీసుకోవడంలో ఇబ్బంది.

---

### **లైఫ్ సైకిల్ (Life Cycle):**
క్యాన్సర్ సాధారణంగా సున్నితంగా ప్రారంభమవుతుంది, కొన్ని కణాల మార్పులు జరుగుతాయి. ఈ కణాల మార్పులు ఏమీ చేయకపోతే, అవి పెరిగి, ఇతర భాగాలకు వ్యాపిస్తాయి (మెటాస్టేసిస్), తద్వారా చికిత్స కష్టతరం అవుతుంది.

---

### **ప్రవర్తన (Behavior):**
1. పొగ తాగడం మరియు మాంసాహార ఆహారం ఎక్కువగా తినడం క్యాన్సర్‌కి ముఖ్యమైన కారణాలు.
2. చెడు జీవనశైలీ మరియు అధిక ఒత్తిడి క్యాన్సర్‌ని ప్రేరేపించవచ్చు.
3. శారీరక క్రియాశీలత లేకపోవడం లేదా అవ్యక్తంగా ఉండటం కూడా ఒక మూలకం కావచ్చు.

---

### **ట్రిగర్స్ (Triggers):**
1. పొగ తాగడం, తంబాకూ, మాంసాహార ఆహారం.
2. అధిక కొవ్వు, తక్కువ పౌష్టిక ఆహారం.
3. కీమికల్స్, కిరణాలు లేదా ఇతర కార్సినోజెన్ల నుండి ఉత్పత్తి చేయబడిన కాలుష్యం.
4. నిర్లక్ష్యంగా ధూమపానం, ఎక్కువ మద్యం సేవించడం.

---

### **జాగ్రత్తలు (Precautions):**
1. పొగ తాగడం మరియు మద్యం సేవించడం తప్పించండి.
2. మంచి ఆహార అలవాట్లు పాటించండి, పండ్లు, కూరగాయలు మరియు పూర్తి ధాన్యాలు ఎక్కువగా తీసుకోండి.
3. ప్రతిరోజూ వ్యాయామం చేయండి మరియు మీ బరువును నియంత్రించండి.
4. చర్మాన్ని సూర్యరశ్మి నుండి రక్షించండి.
5. రెగ్యులర్ స్క్రీనింగ్, ఆరోగ్య పరీక్షలు చేయించుకోండి.

---

### **డాక్టర్‌ను సంప్రదించవలసిన సమయం (When to Consult Doctor):**
1. ఒక గిట్టు లేదా గుట్ట 2 వారాల పాటు నిలిచి ఉంటే.
2. అపరిచిత బరువు తగ్గడం లేదా శక్తి కోల్పోవడం.
3. ఎక్కువ నొప్పి లేదా అసౌకర్యం ఉంటే.
4. మూత్రం, కీడులో లేదా ఉబ్బటంలో రక్తం కనిపించినప్పుడు.
5. శరీరంలో ఏదైనా అనామక మార్పులు కనిపించినప్పుడు.

---

### **సెల్ఫ్ కేర్ (Self Care):**
1. ఆరోగ్యకరమైన జీవనశైలి మరియు సరైన ఆహారం పాటించండి.
2. పొగ తాగడం మరియు మద్యం సేవించడం త్యజించండి.
3. ఒత్తిడిని తగ్గించుకోవడానికి మరియు చక్కగా నిద్రపోయేందుకు చర్యలు తీసుకోండి.
4. రెగ్యులర్ ఆరోగ్య పరీక్షలు చేయించుకోండి.

---

### **ఎమర్జెన్సీ నోటు (Emergency Note):**
గంభీరమైన లక్షణాలు అనుభవిస్తే, ముఖ్యంగా శ్వాస తీసుకోవడంలో ఇబ్బంది, రక్తస్రావం లేదా తీవ్రమైన నొప్పి ఉంటే, వెంటనే డాక్టర్‌ను సంప్రదించండి. క్యాన్సర్ మరింత వ్యాప్తి చెందకుండా ముందే నిర్ధారణ, చికిత్స తీసుకోవడం చాలా ముఖ్యం.
    `,
    "image": "./images/cancer.jpg"
},
  "cancer": {
    "details": `
Cancer is a condition caused by the abnormal growth of cells in the body. It can affect almost any part of the body and may spread to other areas if untreated.

---

Description:
Cancer occurs when the body's normal cell cycle breaks down, leading to uncontrolled cell division and the formation of tumors. It can be benign (non-cancerous) or malignant (cancerous).

Common Symptoms:
1. Lumps or swelling in any part of the body.
2. Unexplained weight loss.
3. Persistent fatigue.
4. Changes in skin texture or color.
5. Persistent pain in a specific area.

---

Common Causes:
1. Genetic mutations.
2. Smoking and alcohol consumption.
3. Exposure to radiation or harmful chemicals.
4. Viral infections (e.g., HPV, Hepatitis B/C).
5. Poor dietary habits and obesity.


Associative Symptoms:
1. Fever, night sweats.
2. Loss of appetite.
3. Blood in stool, urine, or sputum.
4. Persistent cough or breathing difficulties.

Life Cycle:
Cancer may develop gradually, starting with small changes in the cells. Over time, untreated cancer can spread to other parts of the body (metastasis), making it harder to treat.

Behavioral Triggers:
1. Smoking, chewing tobacco.
2. High-fat, low-fiber diets.
3. Sedentary lifestyle and obesity.
4. Exposure to carcinogens in the environment.

Precautions:
1. Avoid tobacco and alcohol.
2. Maintain a healthy diet with fruits and vegetables.
3. Exercise regularly and manage your weight.
4. Protect your skin from prolonged sun exposure.
5. Regular screenings and check-ups.

When to Consult a Doctor:
1. If a lump or swelling persists for more than a few weeks.
2. Unexplained weight loss or fatigue.
3. Persistent pain or discomfort in any part of the body.
4. Blood in stool, urine, or sputum.
5. Any other unusual changes in the body.

Self-Care:
1. Follow a healthy lifestyle and balanced diet.
2. Avoid smoking and excessive alcohol.
3. Manage stress and sleep well.
4. Attend regular health check-ups.



### **Emergency Note:**
If you experience severe symptoms such as difficulty breathing, uncontrollable bleeding, or persistent severe pain, seek immediate medical attention. Early diagnosis and treatment are crucial for improving outcomes.
    `,
    "image": "./images/cancer.jpg"
}












  




};

// Display Messages
function displayMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender;

    // Display message with a <pre> tag to preserve formatting
    if (sender === 'bot') {
        const preTag = document.createElement('pre');
        preTag.textContent = message;
        messageDiv.appendChild(preTag);
    } else {
        messageDiv.textContent = message;
    }

    document.getElementById('messages').appendChild(messageDiv);
}

// Display Medicine Details
function getMedicineDetails(medicine) {
    const medicineDetails = medicineData[medicine.toLowerCase()];
    if (medicineDetails) {
        displayMessage(medicineDetails.details, 'bot');
        document.getElementById('medicineImg').src = medicineDetails.image;
        document.getElementById('medicineImg').alt = medicine;
        document.getElementById('medicineImage').style.display = 'block';
        document.getElementById('listenBtn').disabled = false;
    } else {
        displayMessage('Sorry, we could not find the medicine you are looking for.', 'bot');
    }
}

// Handle the listen button functionality
function listenToDetails() {
    const medicineName = document.getElementById('medicineInput').value.trim();
    const medicineDetails = medicineData[medicineName.toLowerCase()];
    if (medicineDetails) {
        const utterance = new SpeechSynthesisUtterance(medicineDetails.details);
        window.speechSynthesis.speak(utterance);
        document.getElementById('stopBtn').disabled = false;
    }
}

// Stop the speech
function stopListening() {
    window.speechSynthesis.cancel();
    document.getElementById('stopBtn').disabled = true;
}

// Start the speech recognition for mic button
function startMicRecognition() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    
    recognition.start();

    recognition.onresult = function(event) {
        const medicineName = event.results[0][0].transcript;
        document.getElementById('medicineInput').value = medicineName;
        displayMessage(`You said: ${medicineName}`, 'user');
        getMedicineDetails(medicineName);
    };

    recognition.onerror = function(event) {
        displayMessage('Sorry, I couldn\'t understand that. Please try again.', 'bot');
    };
}

// Add event listeners
document.getElementById('searchBtn').addEventListener('click', () => {
    const medicineName = document.getElementById('medicineInput').value.trim();
    getMedicineDetails(medicineName);
});

document.getElementById('micBtn').addEventListener('click', startMicRecognition);
document.getElementById('listenBtn').addEventListener('click', listenToDetails);
document.getElementById('stopBtn').addEventListener('click', stopListening);
