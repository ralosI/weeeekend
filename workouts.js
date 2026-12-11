// 5 Sections x 5 Tiers x 10 Workouts = 250 Total Home/Barbell/Band Workouts
// Tiers map to Sorcerer Grades:
// Tier 1: Level 0–9 (Ungraded)
// Tier 2: Level 10–19 (Grade 4)
// Tier 3: Level 20–29 (Grade 3)
// Tier 4: Level 30–39 (Grade 2)
// Tier 5: Level 40–50 (Grade 1 / Special Grade)

const WORKOUT_DATABASE = {
  abs: {
    1: [
      { task: "Do 3 sets of 15 Crunches", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Exhale sharply at the top of each rep; keep lower back pressed into the floor." },
      { task: "Hold a Front Plank for 30 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 30, unit: "sec", note: "Brace glutes and core; avoid letting hips sag." },
      { task: "Do 3 sets of 12 Dead Bugs per side", eq: "BODYWEIGHT", baseVal: 12, unit: "reps/side", note: "Move opposite arm and leg slowly while keeping lumbar spine flat." },
      { task: "Do 3 sets of 10 Lying Leg Raises", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Lower legs under a 3-second count without touching the floor." },
      { task: "Do 3 sets of 20 Heel Touches", eq: "BODYWEIGHT", baseVal: 20, unit: "reps", note: "Keep shoulder blades lifted off the mat throughout." },
      { task: "Do 3 sets of 12 Banded Kneeling Crunches", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Anchor band high; curl ribs toward pelvis rather than hinging at hips." },
      { task: "Do 3 sets of 15 Bird-Dogs per side", eq: "BODYWEIGHT", baseVal: 15, unit: "reps/side", note: "Pause for 1 second at full extension without rotating hips." },
      { task: "Hold a Side Plank for 20 seconds per side (3 sets)", eq: "BODYWEIGHT", baseVal: 20, unit: "sec/side", note: "Stack feet and keep torso in a rigid straight line." },
      { task: "Do 3 sets of 12 Reverse Crunches", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Curl pelvis off the floor using lower abs, not momentum." },
      { task: "Do 3 sets of 20 Flutter Kicks", eq: "BODYWEIGHT", baseVal: 20, unit: "kicks", note: "Keep legs straight and 6 inches above the ground." }
    ],
    2: [
      { task: "Do 3 sets of 20 Bicycle Crunches", eq: "BODYWEIGHT", baseVal: 20, unit: "reps", note: "Rotate torso fully so shoulder aims toward opposite knee." },
      { task: "Hold a Front Plank for 50 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 50, unit: "sec", note: "Pull elbows toward toes to maximize abdominal tension." },
      { task: "Do 3 sets of 12 Banded Pallof Presses per side", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps/side", note: "Resist rotational pull from the anchor; hold full extension for 2 seconds." },
      { task: "Do 3 sets of 15 V-Ups", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Keep knees locked and reach hands toward ankles at the peak." },
      { task: "Do 3 sets of 24 Russian Twists", eq: "BODYWEIGHT", baseVal: 24, unit: "twists", note: "Lean back 45 degrees and tap the floor beside each hip." },
      { task: "Do 3 sets of 15 Lying Leg Raises with Hip Thrust", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Press heels straight toward the ceiling at the top of every raise." },
      { task: "Do 3 sets of 12 Banded Woodchoppers per side", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps/side", note: "Keep arms extended and rotate through the thoracic spine." },
      { task: "Hold a Hollow Body Hold for 30 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 30, unit: "sec", note: "Press lower back firmly into the floor; elevate shoulders and heels." },
      { task: "Do 3 sets of 30 Mountain Climbers", eq: "BODYWEIGHT", baseVal: 30, unit: "reps", note: "Drive knees straight forward while keeping shoulders stacked over wrists." },
      { task: "Do 3 sets of 15 Banded Dead Bugs", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Hold a stretched band overhead to create constant anti-extension tension." }
    ],
    3: [
      { task: "Do 4 sets of 8 Barbell Rollouts", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Roll out as far as possible without lower back arching; pull back with lats and abs." },
      { task: "Hold an RKC Plank for 40 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 40, unit: "sec", note: "Maximal full-body contraction—clench fists, quads, glutes, and abs simultaneously." },
      { task: "Do 4 sets of 15 Heavy Banded Kneeling Crunches", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Use heavy band tension and pause for 2 seconds in peak spinal flexion." },
      { task: "Do 4 sets of 12 Barbell Landmine Rotations per side", eq: "BARBELL", baseVal: 12, unit: "reps/side", note: "Keep arms straight and pivot feet slightly while controlling the arc." },
      { task: "Hold a Hollow Body Hold for 45 seconds (4 sets)", eq: "BODYWEIGHT", baseVal: 45, unit: "sec", note: "Arms fully extended overhead beside ears." },
      { task: "Do 4 sets of 10 Dragon Flag Negatives", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Anchor hands behind head; lower rigid body under a 4-second eccentric." },
      { task: "Do 4 sets of 15 Banded Bicycle Crunches", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Loop a mini-band around feet to add resistance to every knee drive." },
      { task: "Do 4 sets of 20 Hollow Body Rocks", eq: "BODYWEIGHT", baseVal: 20, unit: "rocks", note: "Maintain rigid banana shape without breaking at the hips." },
      { task: "Do 4 sets of 12 Side Plank Hip Dips per side", eq: "BODYWEIGHT", baseVal: 12, unit: "reps/side", note: "Lower hip lightly to floor and drive high through the obliques." },
      { task: "Hold a Tuck L-Sit on Floor for 20 seconds (4 sets)", eq: "BODYWEIGHT", baseVal: 20, unit: "sec", note: "Depress shoulders hard and push palms flat into the floor." }
    ],
    4: [
      { task: "Do 4 sets of 12 Standing Barbell Rollouts (or extended ramp)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Keep arms locked and brace core before initiating the rollout." },
      { task: "Do 4 sets of 6 Full Dragon Flags", eq: "BODYWEIGHT", baseVal: 6, unit: "reps", note: "Pivot strictly from the upper shoulders; keep hips completely straight." },
      { task: "Hold a One-Leg L-Sit on Floor for 20 seconds per side (4 sets)", eq: "BODYWEIGHT", baseVal: 20, unit: "sec/side", note: "Keep extended leg locked at knee height with pointed toes." },
      { task: "Do 4 sets of 15 Barbell Landmine Side Bends per side", eq: "BARBELL", baseVal: 15, unit: "reps/side", note: "Move strictly in the frontal plane without leaning forward." },
      { task: "Do 4 sets of 15 Banded V-Ups", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Anchor band behind head and hold ends to overload upper spinal flexion." },
      { task: "Do 4 sets of 10 Windshield Wipers (Floor)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Keep legs vertical and lower slowly side-to-side without touching floor." },
      { task: "Hold a Body Saw Plank for 45 seconds (4 sets)", eq: "BODYWEIGHT", baseVal: 45, unit: "sec", note: "Shift body forward and backward over forearms slowly." },
      { task: "Do 4 sets of 8 Barbell Sit-Ups (Barbell held overhead)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Keep empty or light barbell pressed directly over shoulders throughout." },
      { task: "Do 4 sets of 15 Heavy Banded Pallof Press Iso-Holds (3s pause)", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Step further from anchor to maximize anti-rotation torque." },
      { task: "Do 4 sets of 20 Pike Compressions (Seated)", eq: "BODYWEIGHT", baseVal: 20, unit: "reps", note: "Place hands beside knees and lift straight legs without leaning back." }
    ],
    5: [
      { task: "Hold a Full Floor L-Sit for 20 seconds (5 sets)", eq: "BODYWEIGHT", baseVal: 20, unit: "sec", note: "Lock knees, point toes, and keep hips pushed slightly forward." },
      { task: "Do 5 sets of 5 Standing Barbell Rollouts", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Full extension from standing feet to nose-to-floor." },
      { task: "Do 5 sets of 10 Strict Dragon Flags (3-second pause at 45°)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Zero hip pike allowed on the ascent." },
      { task: "Do 5 sets of 10 Barbell Suitcase Deadlifts per side", eq: "BARBELL", baseVal: 10, unit: "reps/side", note: "Keep torso upright against unilateral barbell load." },
      { task: "Hold a V-Sit on Floor for 12 seconds (5 sets)", eq: "BODYWEIGHT", baseVal: 12, unit: "sec", note: "Compress chest toward thighs while keeping knees locked." },
      { task: "Do 5 sets of 12 Barbell Overhead Carry Walks (30 steps)", eq: "BARBELL", baseVal: 30, unit: "steps", note: "Ribs pulled down; zero lumbar hyperextension." },
      { task: "Do 5 sets of 15 Band-Resisted Dragon Flag Negatives", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Loop band around ankles to pull legs downward during the eccentric." },
      { task: "Do 5 sets of 12 Ab Wheel / Barbell Rollout Stir-the-Pots", eq: "BARBELL", baseVal: 12, unit: "circles", note: "Hold extended rollout position and draw small circles with the bar." },
      { task: "Do 5 sets of 15 Hanging/Floor Pike Leg Lifts to Vertical", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Control descent with zero momentum." },
      { task: "Hold a Hollow Body Hold with Barbell Overhead for 40 seconds (4 sets)", eq: "BARBELL", baseVal: 40, unit: "sec", note: "Hold loaded or empty barbell behind head just off the floor." }
    ]
  },

  arms: {
    1: [
      { task: "Do 3 sets of 12 Banded Bicep Curls", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Pin elbows to ribs and squeeze biceps hard at the top." },
      { task: "Do 3 sets of 12 Banded Tricep Pushdowns", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Anchor band high; lock elbows fully at the bottom of each rep." },
      { task: "Do 3 sets of 10 Bench/Chair Tricep Dips", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Keep back close to the edge and lower until elbows reach 90 degrees." },
      { task: "Do 3 sets of 10 Banded Hammer Curls", eq: "RESISTANCE BAND", baseVal: 10, unit: "reps", note: "Keep palms facing each other to target the brachialis." },
      { task: "Do 3 sets of 8 Close-Grip Knee Push-Ups", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Keep elbows tucked tight to the torso." },
      { task: "Do 3 sets of 12 Banded Overhead Tricep Extensions", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Keep elbows pointed straight forward and stretch the long head." },
      { task: "Do 3 sets of 10 Empty Barbell Bicep Curls", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Zero torso swing; control the lowering phase for 2 seconds." },
      { task: "Do 3 sets of 15 Banded Wrist Curls", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Rest forearms on thighs and curl palms upward." },
      { task: "Do 3 sets of 8 Bodyweight Tricep Extensions (Elevated surface)", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Lower forehead under the edge of a sturdy table or bench." },
      { task: "Do 3 sets of 12 Banded Reverse Curls", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Overhand grip; targets forearms and brachioradialis." }
    ],
    2: [
      { task: "Do 3 sets of 12 Barbell Bicep Curls", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Full extension at the bottom; strict posture at the top." },
      { task: "Do 3 sets of 10 Close-Grip Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Hands shoulder-width apart; elbows brush ribs." },
      { task: "Do 3 sets of 12 Barbell Lying Skullcrushers", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Lower bar to forehead/hairline and extend smoothly." },
      { task: "Do 3 sets of 15 Banded Concentration Curls per arm", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps/arm", note: "Brace elbow against inner thigh for strict isolation." },
      { task: "Do 3 sets of 12 Barbell Reverse Curls", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Keep wrists neutral and elbows locked in place." },
      { task: "Do 3 sets of 15 Banded Tricep Kickbacks per arm", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps/arm", note: "Hinge torso forward and hold peak contraction for 1 second." },
      { task: "Do 3 sets of 10 Diamond Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Form a triangle with thumbs and index fingers under sternum." },
      { task: "Do 3 sets of 12 Close-Grip Barbell Floor Presses", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Pause triceps lightly on floor before pressing explosively." },
      { task: "Do 3 sets of 20 Banded Cross-Body Hammer Curls", eq: "RESISTANCE BAND", baseVal: 20, unit: "reps", note: "Curl hand across toward the opposite shoulder." },
      { task: "Do 3 sets of 15 Barbell Behind-the-Back Wrist Curls", eq: "BARBELL", baseVal: 15, unit: "reps", note: "Let bar roll to fingertips and curl tightly back into palm." }
    ],
    3: [
      { task: "Do 4 sets of 10 Heavy Barbell Curls (3-second eccentric)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Fight gravity on every descent." },
      { task: "Do 4 sets of 10 Bodyweight Floor Tricep Extensions", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Start in forearm plank and press simultaneously onto palms." },
      { task: "Do 4 sets of 12 Barbell Drag Curls", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Pull elbows backward while dragging the bar straight up the torso." },
      { task: "Do 4 sets of 12 Close-Grip Barbell Bench/Floor Presses", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Heavy triceps overload; keep shoulders retracted." },
      { task: "Do 4 sets of 15 Band-Resisted Diamond Push-Ups", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Loop resistance band across upper back and under palms." },
      { task: "Do 4 sets of 12 Seated Barbell Overhead Tricep Extensions", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Lower bar behind head for a deep long-head stretch." },
      { task: "Do 4 sets of 21s Barbell Bicep Curls", eq: "BARBELL", baseVal: 21, unit: "reps", note: "7 bottom-half reps, 7 top-half reps, 7 full-range reps." },
      { task: "Do 4 sets of 15 Heavy Banded Pushdowns (2-second lockouts)", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Flare wrists slightly outward at full extension." },
      { task: "Do 4 sets of 8 Pelican Curl Negatives (Band/Ring assisted)", eq: "RESISTANCE BAND", baseVal: 8, unit: "reps", note: "Extend arms behind torso under tension to load stretched biceps." },
      { task: "Hold a Barbell 90-Degree Bicep Iso-Hold for 30 seconds (4 sets)", eq: "BARBELL", baseVal: 30, unit: "sec", note: "Hold elbows bent at exactly 90 degrees without letting bar drop." }
    ],
    4: [
      { task: "Do 4 sets of 8 Strict Wall-Back Barbell Curls", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Keep head, upper back, and glutes pressed flat against a wall." },
      { task: "Do 4 sets of 10 JM Presses with Barbell", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Hybrid between a close-grip press and skullcrusher; lower bar to chin/neck." },
      { task: "Do 4 sets of 12 Tiger Bend Push-Ups", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Lower from push-up onto forearms, then press back up cleanly." },
      { task: "Do 4 sets of 10 Band-Resisted Barbell Curls", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Stand on a resistance band while holding the barbell for accommodating resistance." },
      { task: "Do 4 sets of 12 Barbell Skullcrushers + Close-Grip Press Superset", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Complete 12 skullcrushers then immediately perform 12 presses." },
      { task: "Do 4 sets of 10 Pseudo Planche Push-Ups (Narrow Grip)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Turn fingers outward and lean shoulders forward over wrists." },
      { task: "Do 4 sets of 15 Single-Arm Heavy Banded Overhead Extensions", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps/arm", note: "Keep upper arm vertical next to ear." },
      { task: "Do 4 sets of 12 Barbell Cheat Curls with 5-Second Negatives", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Controlled overload on the eccentric phase." },
      { task: "Do 4 sets of 10 Sphinx Push-Ups (Feet Elevated)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Place feet on a bench/couch to shift bodyweight onto triceps." },
      { task: "Do 4 sets of 20 Barbell Plate/Bar Pinch Holds (30 seconds)", eq: "BARBELL", baseVal: 30, unit: "sec", note: "Crush grip strength for forearm density." }
    ],
    5: [
      { task: "Do 5 sets of 6 Heavy Strict Barbell Curls", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Maximal strict load; zero hip drive." },
      { task: "Do 5 sets of 8 Heavy Close-Grip Barbell Floor Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Pause 2 seconds on the floor with elbows tucked." },
      { task: "Do 5 sets of 8 One-Arm Tricep Push-Ups (Elevated or Floor)", eq: "BODYWEIGHT", baseVal: 8, unit: "reps/arm", note: "Keep torso square and press through the palm." },
      { task: "Do 5 sets of 10 Band-Resisted Barbell Skullcrushers", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Anchor band under upper back to peak tension at lockout." },
      { task: "Do 5 sets of 12 Barbell French Presses (Seated)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Keep core braced and flare elbows minimally." },
      { task: "Do 5 sets of 15 Heavy Banded Spider Curls (Incline/Bent-Over)", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Let arms hang straight down perpendicular to floor." },
      { task: "Do 5 sets of 12 Feet-Elevated Diamond Push-Ups (3s pause at bottom)", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Chest touches thumbs on every rep." },
      { task: "Do 5 sets of 10 Heavy Barbell Reverse Curls", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Strict form; builds thick brachioradialis." },
      { task: "Do 5 sets of 12 Bicep/Tricep Mechanical Drop Set (Barbell)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Wide-grip curls to failure, then narrow-grip curls immediately." },
      { task: "Hold a Single-Arm Banded Bicep Iso-Hold for 35 seconds per arm (4 sets)", eq: "RESISTANCE BAND", baseVal: 35, unit: "sec/arm", note: "Peak contraction hold under heavy band tension." }
    ]
  },

  legs: {
    1: [
      { task: "Do 3 sets of 15 Bodyweight Squats", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Break at hips and knees together; descend until thighs are parallel." },
      { task: "Do 3 sets of 10 Reverse Lunges per leg", eq: "BODYWEIGHT", baseVal: 10, unit: "reps/leg", note: "Keep front shin vertical and lightly tap back knee to floor." },
      { task: "Do 3 sets of 15 Glute Bridges", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "Drive through heels and squeeze glutes at full hip extension." },
      { task: "Do 3 sets of 20 Standing Calf Raises", eq: "BODYWEIGHT", baseVal: 20, unit: "reps", note: "Pause 1 second at full ankle extension; avoid bouncing." },
      { task: "Hold a Wall Sit for 35 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 35, unit: "sec", note: "Thighs parallel to floor, knees at 90 degrees." },
      { task: "Do 3 sets of 15 Banded Lateral Walks per direction", eq: "RESISTANCE BAND", baseVal: 15, unit: "steps/side", note: "Place mini-band above knees and keep constant tension." },
      { task: "Do 3 sets of 12 Banded Good Mornings", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Stand on band, loop behind neck, and hinge hips backward with flat back." },
      { task: "Do 3 sets of 10 Step-Ups per leg (Sturdy chair/box)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps/leg", note: "Drive exclusively through the top leg without pushing off the back foot." },
      { task: "Do 3 sets of 15 Banded Seated Leg Extensions", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Anchor band behind chair leg and lock out quads." },
      { task: "Do 3 sets of 12 Banded Lying Hamstring Curls", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Anchor band low, loop around heels, and curl toward glutes." }
    ],
    2: [
      { task: "Do 3 sets of 12 Barbell Back Squats", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Brace core before descent; drive knees out over toes." },
      { task: "Do 3 sets of 10 Barbell Romanian Deadlifts (RDLs)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Push hips straight back until deep hamstring stretch is felt." },
      { task: "Do 3 sets of 10 Bulgarian Split Squats per leg", eq: "BODYWEIGHT", baseVal: 10, unit: "reps/leg", note: "Elevate rear foot on bench/couch; keep torso upright." },
      { task: "Do 3 sets of 12 Barbell Hip Thrusts", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Rest upper back on bench/couch; chin tucked throughout." },
      { task: "Do 3 sets of 12 Walking Lunges per leg", eq: "BODYWEIGHT", baseVal: 12, unit: "reps/leg", note: "Smooth continuous stride without pausing between steps." },
      { task: "Do 3 sets of 15 Banded Squats", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Stand on band and loop over shoulders for ascending resistance." },
      { task: "Do 3 sets of 15 Single-Leg Calf Raises per leg", eq: "BODYWEIGHT", baseVal: 15, unit: "reps/leg", note: "Full stretch at bottom, full lockout at top." },
      { task: "Do 3 sets of 12 Barbell Good Mornings", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Soft knee bend; hinge strictly at the hips." },
      { task: "Do 3 sets of 12 Jump Squats", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Land softly with bent knees and immediately transition into next rep." },
      { task: "Do 3 sets of 15 Banded Pull-Throughs", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Anchor band behind you; snap hips forward forcefully." }
    ],
    3: [
      { task: "Do 4 sets of 8 Barbell Front Squats", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Keep elbows high and torso vertical to overload the quads." },
      { task: "Do 4 sets of 8 Barbell Conventional Deadlifts", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Pull slack out of bar before lifting; keep bar dragging up shins." },
      { task: "Do 4 sets of 8 Barbell Bulgarian Split Squats per leg", eq: "BARBELL", baseVal: 8, unit: "reps/leg", note: "Barbell across upper back; control the bottom position." },
      { task: "Do 4 sets of 10 Nordic Hamstring Curl Negatives (Feet anchored)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Anchor heels under heavy couch/barbell; lower torso as slowly as possible." },
      { task: "Do 4 sets of 12 Barbell Sumo Deadlifts", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Wide stance, toes pointed out, drive knees open." },
      { task: "Do 4 sets of 15 Standing Barbell Calf Raises", eq: "BARBELL", baseVal: 15, unit: "reps", note: "Hold barbell across traps; 2-second squeeze at top." },
      { task: "Do 4 sets of 10 Band-Resisted Barbell RDLs", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Stand on a heavy band while holding the barbell." },
      { task: "Do 4 sets of 8 Reverse Nordic Curls", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Kneel upright and lean entire torso backward while keeping hips extended." },
      { task: "Do 4 sets of 10 Barbell Reverse Lunges per leg", eq: "BARBELL", baseVal: 10, unit: "reps/leg", note: "Step back smoothly and drive forcefully through front heel." },
      { task: "Do 4 sets of 12 Cossack Squats per side", eq: "BODYWEIGHT", baseVal: 12, unit: "reps/side", note: "Keep working heel flat on floor and opposite leg straight." }
    ],
    4: [
      { task: "Do 4 sets of 6 Pause Barbell Back Squats (3-second pause at bottom)", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Stay tight in the hole; do not relax hamstrings at the bottom." },
      { task: "Do 4 sets of 8 Barbell Deficit Deadlifts", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Stand on a 1–2 inch platform/plates to increase range of motion." },
      { task: "Do 4 sets of 6 Assisted Pistol Squats per leg", eq: "RESISTANCE BAND", baseVal: 6, unit: "reps/leg", note: "Hold suspended band lightly for balance only; descend below parallel." },
      { task: "Do 4 sets of 8 Heavy Barbell Hip Thrusts (3-second hold at top)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Posterior pelvic tilt at lockout." },
      { task: "Do 4 sets of 8 Barbell Zercher Squats", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Hold barbell in the crook of elbows; massive upper back and quad demand." },
      { task: "Do 4 sets of 10 Single-Leg Barbell RDLs per leg", eq: "BARBELL", baseVal: 10, unit: "reps/leg", note: "Keep hips square to the floor throughout." },
      { task: "Do 4 sets of 10 Shrimp Squats per leg", eq: "BODYWEIGHT", baseVal: 10, unit: "reps/leg", note: "Hold rear foot behind glutes and lightly tap rear knee to floor." },
      { task: "Do 4 sets of 8 Barbell Hack Squats (Bar behind legs)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Pull barbell from behind calves with upright torso." },
      { task: "Do 4 sets of 12 Band-Resisted Barbell Front Squats", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Loop resistance band under feet and over barbell sleeves." },
      { task: "Do 4 sets of 15 Single-Leg Elevated Glute Bridges per leg", eq: "BODYWEIGHT", baseVal: 15, unit: "reps/leg", note: "Heel on bench/couch; drive hip to full extension." }
    ],
    5: [
      { task: "Do 5 sets of 5 Heavy Barbell Back Squats", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Maximal bracing and explosive concentric drive." },
      { task: "Do 5 sets of 5 Heavy Barbell Deadlifts", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Reset every rep on the floor; zero touch-and-go bouncing." },
      { task: "Do 5 sets of 6 Strict Bodyweight Pistol Squats per leg", eq: "BODYWEIGHT", baseVal: 6, unit: "reps/leg", note: "Unassisted full-depth single-leg squats." },
      { task: "Do 5 sets of 6 Full Nordic Hamstring Curls", eq: "BODYWEIGHT", baseVal: 6, unit: "reps", note: "Lower to floor and pull back up using hamstrings." },
      { task: "Do 5 sets of 6 Pause Barbell Front Squats (3-second bottom hold)", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Keep elbows pointed straight forward throughout." },
      { task: "Do 5 sets of 8 Heavy Barbell Bulgarian Split Squats per leg", eq: "BARBELL", baseVal: 8, unit: "reps/leg", note: "High unilateral load; control every inch." },
      { task: "Do 5 sets of 10 Barbell Jefferson Deadlifts", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Straddle the barbell and lift with anti-rotation core stability." },
      { task: "Do 5 sets of 8 Barbell Sissy Squats (or Bodyweight Full Range)", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Push knees far forward while keeping hips and torso aligned." },
      { task: "Do 5 sets of 10 Band-Resisted Barbell Deadlifts", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Double-loop heavy band under feet and over bar." },
      { task: "Do 5 sets of 6 Barbell Snatch-Grip Deadlifts", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Wide grip increases deficit and upper-back demand." }
    ]
  },

  chest: {
    1: [
      { task: "Do 3 sets of 10 Standard Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Keep body in a straight plank; chest touches floor on every rep." },
      { task: "Do 3 sets of 12 Incline Push-Ups (Hands on bench/table)", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Keep elbows tucked at a 45-degree angle from torso." },
      { task: "Do 3 sets of 12 Banded Chest Presses", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Wrap band behind upper back and press hands forward." },
      { task: "Do 3 sets of 12 Banded Chest Flyes", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Keep slight elbow bend and squeeze pecs together at midline." },
      { task: "Do 3 sets of 10 Empty Barbell Floor Presses", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Retract shoulder blades into the floor before pressing." },
      { task: "Do 3 sets of 8 Negative Push-Ups (4-second descent)", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Lower slowly to floor, reset via knees, repeat." },
      { task: "Do 3 sets of 12 Wide-Grip Push-Ups", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Hands slightly wider than shoulder-width to emphasize outer pecs." },
      { task: "Do 3 sets of 15 Banded Single-Arm Crossovers per side", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps/side", note: "Anchor band behind you and sweep arm across chest." },
      { task: "Hold a Bottom-of-Push-Up Iso-Hold for 20 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 20, unit: "sec", note: "Hover chest 2 inches above the floor." },
      { task: "Do 3 sets of 12 Banded Pullovers (Lying on floor)", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Anchor band behind head and pull straight arms to hips." }
    ],
    2: [
      { task: "Do 3 sets of 12 Barbell Floor Presses", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Touch triceps lightly to floor and drive bar up smoothly." },
      { task: "Do 3 sets of 12 Decline Push-Ups (Feet elevated on bench/couch)", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Targets clavicular (upper) chest fibers." },
      { task: "Do 3 sets of 15 Band-Resisted Push-Ups", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Loop resistance band across upper back and anchor under palms." },
      { task: "Do 3 sets of 12 Barbell Bench Presses (if bench available, else Floor Press)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Lower bar to mid-sternum with controlled tempo." },
      { task: "Do 3 sets of 12 Archer Push-Ups (Alternating sides)", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Keep one arm straight while pressing primarily with the working side." },
      { task: "Do 3 sets of 15 Heavy Banded Chest Flyes (2-second squeeze)", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Focus on bringing biceps together across chest." },
      { task: "Do 3 sets of 12 Single-Arm Landmine Presses per arm", eq: "BARBELL", baseVal: 12, unit: "reps/arm", note: "Press barbell sleeve upward at an angle; great for upper chest." },
      { task: "Do 3 sets of 10 Tempo Push-Ups (3s down, 2s pause, explosive up)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Eliminate elastic bounce at the bottom." },
      { task: "Do 3 sets of 12 Barbell Pullovers", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Keep slight bend in elbows and stretch ribcage." },
      { task: "Do 3 sets of 15 Banded Low-to-High Chest Flyes", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Anchor band low and scoop hands upward to eye level." }
    ],
    3: [
      { task: "Do 4 sets of 8 Barbell Bench / Floor Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Heavier load; keep wrists stacked directly over elbows." },
      { task: "Do 4 sets of 10 Feet-Elevated Band-Resisted Push-Ups", eq: "RESISTANCE BAND", baseVal: 10, unit: "reps", note: "Combine decline angle with band tension across back." },
      { task: "Do 4 sets of 10 Barbell Squeeze Presses (Plate/Collar pinch)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Inward pressure throughout the entire press." },
      { task: "Do 4 sets of 10 Plyometric Clap Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Explode off the floor with maximal upper-body force." },
      { task: "Do 4 sets of 12 Two-Handed Barbell Landmine Presses", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Clamp hands around the barbell end and squeeze pecs hard at top." },
      { task: "Do 4 sets of 12 Dive Bomber Push-Ups", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Sweep chest low along the floor through a full arc." },
      { task: "Do 4 sets of 12 Wide-Grip Barbell Floor Presses", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Grip wider than shoulder width to isolate sternal pecs." },
      { task: "Do 4 sets of 15 Banded SvEND Presses", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Press palms together tightly while extending arms forward against band." },
      { task: "Do 4 sets of 10 Pseudo Planche Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Shift shoulders forward past wrists to increase leverage load." },
      { task: "Do 4 sets of 12 Spoto Barbell Presses (Pause 1 inch off chest/floor)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Hold bar 1 inch above bottom for 2 seconds before pressing." }
    ],
    4: [
      { task: "Do 4 sets of 6 Heavy Barbell Bench / Floor Presses", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Drive feet into floor and keep upper back tight." },
      { task: "Do 4 sets of 8 Strict Archer Push-Ups per side", eq: "BODYWEIGHT", baseVal: 8, unit: "reps/side", note: "Complete all reps on one side before switching." },
      { task: "Do 4 sets of 8 Band-Resisted Barbell Floor Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Run resistance band under upper back and hook onto barbell sleeves." },
      { task: "Do 4 sets of 10 Deficit Push-Ups (Hands elevated on plates/books)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Lower chest below hand level for deep pec stretch." },
      { task: "Do 4 sets of 10 Single-Arm Barbell Floor Presses per arm", eq: "BARBELL", baseVal: 10, unit: "reps/arm", note: "Balance barbell center; challenges anti-rotation stability." },
      { task: "Do 4 sets of 8 Chest-Slap Explosive Push-Ups", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Launch high enough to tap chest mid-air before landing softly." },
      { task: "Do 4 sets of 12 Heavy Banded Chest Flye + Press Superset", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Perform flyes to fatigue, then immediately switch to presses." },
      { task: "Do 4 sets of 10 Incline Barbell Landmine Presses (Kneeling)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Kneel upright and press barbell upward with full pec contraction." },
      { task: "Do 4 sets of 12 Typewriter Push-Ups", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Hold bottom position and glide chest horizontally from hand to hand." },
      { task: "Do 4 sets of 10 Pause Barbell Presses (3-second pause at bottom)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Zero bounce; press explosively on command." }
    ],
    5: [
      { task: "Do 5 sets of 5 Heavy Barbell Bench / Floor Presses", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Near-maximal effort; strict bar path." },
      { task: "Do 5 sets of 5 One-Arm Push-Ups per side", eq: "BODYWEIGHT", baseVal: 5, unit: "reps/side", note: "Minimize hip twist; press cleanly from the floor." },
      { task: "Do 5 sets of 6 Heavy Band-Resisted Barbell Presses", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Heavy band tension peaks at lockout." },
      { task: "Do 5 sets of 8 Band-Resisted Deficit Push-Ups", eq: "RESISTANCE BAND", baseVal: 8, unit: "reps", note: "Hands elevated on plates with heavy band across upper back." },
      { task: "Do 5 sets of 8 Guillotine Barbell Presses (Light/Moderate, strict)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Flare elbows and lower bar toward upper chest/clavicle under full control." },
      { task: "Do 5 sets of 10 Deep Pseudo Planche Push-Ups (2s pause at bottom)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Forward lean maintained throughout entire set." },
      { task: "Do 5 sets of 6 Heavy Single-Arm Barbell Landmine Presses per arm", eq: "BARBELL", baseVal: 6, unit: "reps/arm", note: "Brace abs tightly against heavy unilateral load." },
      { task: "Do 5 sets of 12 Band-Resisted Archer Push-Ups", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Band looped across back to overload unilateral pressing." },
      { task: "Do 5 sets of 8 Barbell Larsen Presses (Legs extended/elevated, no leg drive)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Pure upper-body pressing strength." },
      { task: "Do 5 sets of 15 Mechanical Drop-Set Push-Ups (Decline -> Flat -> Incline)", eq: "BODYWEIGHT", baseVal: 15, unit: "reps", note: "5 reps at each angle without resting." }
    ]
  },

  shoulders: {
    1: [
      { task: "Do 3 sets of 12 Banded Overhead Presses", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Stand on band and press handles straight overhead; avoid arching back." },
      { task: "Do 3 sets of 12 Banded Lateral Raises", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Lead with elbows; raise arms to shoulder height." },
      { task: "Do 3 sets of 15 Banded Face Pulls", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Pull band toward forehead while externally rotating thumbs backward." },
      { task: "Do 3 sets of 12 Banded Front Raises", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Control the descent without swinging torso." },
      { task: "Do 3 sets of 10 Pike Push-Ups (Elevated knees/feet on floor)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Hips high in an inverted V; lower crown of head toward floor." },
      { task: "Do 3 sets of 15 Banded Rear Delt Pull-Aparts", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Keep arms straight at chest height and pull band across collarbone." },
      { task: "Do 3 sets of 10 Empty Barbell Strict Overhead Presses", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Move head back slightly to clear bar path, then push head through at top." },
      { task: "Hold a Wall Handstand / Pike Hold for 25 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 25, unit: "sec", note: "Push floor away actively through shoulders." },
      { task: "Do 3 sets of 12 Scapular Push-Ups", eq: "BODYWEIGHT", baseVal: 12, unit: "reps", note: "Keep elbows locked and protract/retract shoulder blades." },
      { task: "Do 3 sets of 12 Banded Upright Rows", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Pull elbows high and wide to chest level." }
    ],
    2: [
      { task: "Do 3 sets of 10 Standing Barbell Overhead Presses", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Squeeze glutes and abs; press bar in a vertical line." },
      { task: "Do 3 sets of 10 Pike Push-Ups (Feet elevated on bench/couch)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Shifts more bodyweight vertically onto anterior delts." },
      { task: "Do 3 sets of 12 Barbell Upright Rows (Shoulder-width grip)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Keep bar close to torso; stop elbows at shoulder height." },
      { task: "Do 3 sets of 15 Single-Arm Banded Lateral Raises per arm", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps/arm", note: "Pause 1 second at horizontal." },
      { task: "Do 3 sets of 12 Seated Barbell Overhead Presses (Floor Z-Press)", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Sit flat on floor with legs straight; zero leg drive allowed." },
      { task: "Do 3 sets of 15 Bent-Over Banded Rear Delt Flyes", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Hinge torso parallel to floor and sweep arms wide." },
      { task: "Do 3 sets of 10 Barbell Bradford Presses", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Press bar just over head from front to back without full lockout." },
      { task: "Hold a Chest-to-Wall Handstand for 30 seconds (3 sets)", eq: "BODYWEIGHT", baseVal: 30, unit: "sec", note: "Walk feet up wall; keep ribs tucked and shoulders elevated." },
      { task: "Do 3 sets of 12 Barbell Front Raises", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Overhand grip; lift bar smoothly to eye level." },
      { task: "Do 3 sets of 15 Banded Y-Raises", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Raise arms overhead in a 45-degree Y shape for lower traps and delts." }
    ],
    3: [
      { task: "Do 4 sets of 8 Barbell Push Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Shallow vertical knee dip, explosive hip drive, lockout overhead." },
      { task: "Do 4 sets of 8 Deep Pike Push-Ups (Hands elevated on plates/books)", eq: "BODYWEIGHT", baseVal: 8, unit: "reps", note: "Increases overhead pressing range of motion." },
      { task: "Do 4 sets of 10 Behind-the-Neck Barbell Presses (Mobility permitting)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Keep elbows stacked directly beneath the bar." },
      { task: "Do 4 sets of 12 Barbell Landmine Single-Arm Presses per arm", eq: "BARBELL", baseVal: 12, unit: "reps/arm", note: "Kneeling or standing; drive elbow smoothly upward." },
      { task: "Do 4 sets of 15 Heavy Banded Lateral Raises + Partials", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "15 full reps followed immediately by 10 bottom-half pulses." },
      { task: "Do 4 sets of 6 Wall Handstand Push-Up Negatives (4s descent)", eq: "BODYWEIGHT", baseVal: 6, unit: "reps", note: "Lower head smoothly toward floor/pad under strict control." },
      { task: "Do 4 sets of 12 Barbell Snatch-Grip High Pulls", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Explosive pull targeting lateral and rear delts." },
      { task: "Do 4 sets of 15 Heavy Banded Face Pulls with Overhead Reach", eq: "RESISTANCE BAND", baseVal: 15, unit: "reps", note: "Pull to face, then press hands overhead while keeping band taut." },
      { task: "Do 4 sets of 8 Barbell Z-Presses (Heavy)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Demands extreme core rigidity and pure shoulder strength." },
      { task: "Do 4 sets of 10 Hindu Push-Ups", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Reverse the dive-bomber path back into downward dog." }
    ],
    4: [
      { task: "Do 4 sets of 6 Strict Standing Barbell Overhead Presses", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Heavy strict pressing; zero knee bend." },
      { task: "Do 4 sets of 6 Wall-Assisted Handstand Push-Ups", eq: "BODYWEIGHT", baseVal: 6, unit: "reps", note: "Keep elbows tucked at 45 degrees; press smoothly to full lockout." },
      { task: "Do 4 sets of 8 Band-Resisted Barbell Overhead Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Stand on resistance band while holding barbell." },
      { task: "Do 4 sets of 10 Barbell Lu Raises (Full overhead lateral raise)", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Use light weight/plates; raise arms all the way overhead until hands meet." },
      { task: "Do 4 sets of 8 Barbell Viking Presses (Landmine)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Press heavy barbell sleeve overhead with neutral grip." },
      { task: "Do 4 sets of 10 Feet-Elevated Pike Push-Ups (3s pause at bottom)", eq: "BODYWEIGHT", baseVal: 10, unit: "reps", note: "Forehead hovers 1 inch off floor before pressing." },
      { task: "Do 4 sets of 12 Barbell Bent-Over Rear Delt Rows", eq: "BARBELL", baseVal: 12, unit: "reps", note: "Flare elbows wide and pull barbell toward upper chest." },
      { task: "Hold a Chest-to-Wall Handstand for 60 seconds (4 sets)", eq: "BODYWEIGHT", baseVal: 60, unit: "sec", note: "Build maximal overhead endurance and scapular stability." },
      { task: "Do 4 sets of 8 Barbell Klokov Presses (Wide-grip behind neck)", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Strict snatch-grip overhead press." },
      { task: "Do 4 sets of 12 Band-Resisted Pike Push-Ups", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Loop band around upper back and anchor under hands." }
    ],
    5: [
      { task: "Do 5 sets of 5 Heavy Standing Barbell Overhead Presses", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Maximal strict overhead strength." },
      { task: "Do 5 sets of 5 Deficit Wall Handstand Push-Ups (Hands on plates)", eq: "BODYWEIGHT", baseVal: 5, unit: "reps", note: "Lower head below hand level for elite vertical pressing." },
      { task: "Do 5 sets of 5 Heavy Barbell Push Presses", eq: "BARBELL", baseVal: 5, unit: "reps", note: "Overload supramaximal weight overhead." },
      { task: "Do 5 sets of 6 Heavy Barbell Z-Presses", eq: "BARBELL", baseVal: 6, unit: "reps", note: "Strict seated floor press with zero momentum." },
      { task: "Do 5 sets of 8 Band-Resisted Barbell Push Presses", eq: "BARBELL", baseVal: 8, unit: "reps", note: "Explosive drive through heavy band tension." },
      { task: "Do 5 sets of 6 Strict Wall Handstand Push-Ups (3s pause at bottom)", eq: "BODYWEIGHT", baseVal: 6, unit: "reps", note: "Lightly touch head to floor, pause 3 seconds, press." },
      { task: "Do 5 sets of 8 Single-Arm Heavy Barbell Landmine Presses per arm", eq: "BARBELL", baseVal: 8, unit: "reps/arm", note: "Zero torso lean." },
      { task: "Do 5 sets of 10 Barbell 1.5-Rep Overhead Presses", eq: "BARBELL", baseVal: 10, unit: "reps", note: "Press full rep, lower halfway, press back up = 1 rep." },
      { task: "Hold a Freestanding / Wall-Tap Handstand for 45 seconds (5 sets)", eq: "BODYWEIGHT", baseVal: 45, unit: "sec", note: "Balance through finger pressure." },
      { task: "Do 5 sets of 12 Heavy Banded Lateral Raise Drop-Sets", eq: "RESISTANCE BAND", baseVal: 12, unit: "reps", note: "Choke up on band for heavy reps, then widen grip immediately." }
    ]
  }
};
