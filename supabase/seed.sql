-- MaaRaksha Demo Seed Data
-- 25 demo mothers across 5 villages near Bhopal, Madhya Pradesh
-- Includes a mix of green, yellow, and red checkups and sample alerts.

insert into mothers (id, name, village, age, weeks_pregnant, asha_id, phone, asha_phone) values
  -- Village 1: Berasia (asha_01)
  ('10000000-0000-4000-8000-000000000001', 'Sunita Verma',    'Berasia', 24, 28, 'asha_01', '+919000000001', '+919800000001'),
  ('10000000-0000-4000-8000-000000000002', 'Kavita Sharma',   'Berasia', 29, 34, 'asha_01', '+919000000002', '+919800000001'),
  ('10000000-0000-4000-8000-000000000003', 'Pooja Patel',     'Berasia', 22, 18, 'asha_01', '+919000000003', '+919800000001'),
  ('10000000-0000-4000-8000-000000000004', 'Rekha Meena',     'Berasia', 31, 36, 'asha_01', '+919000000004', '+919800000001'),
  ('10000000-0000-4000-8000-000000000005', 'Anita Lodhi',     'Berasia', 26, 22, 'asha_01', '+919000000005', '+919800000001'),

  -- Village 2: Phanda (asha_02)
  ('10000000-0000-4000-8000-000000000006', 'Meena Thakur',    'Phanda',  25, 30, 'asha_02', '+919000000006', '+919800000002'),
  ('10000000-0000-4000-8000-000000000007', 'Radha Kushwaha',  'Phanda',  21, 16, 'asha_02', '+919000000007', '+919800000002'),
  ('10000000-0000-4000-8000-000000000008', 'Sita Ahirwar',    'Phanda',  33, 35, 'asha_02', '+919000000008', '+919800000002'),
  ('10000000-0000-4000-8000-000000000009', 'Geeta Yadav',     'Phanda',  27, 24, 'asha_02', '+919000000009', '+919800000002'),
  ('10000000-0000-4000-8000-000000000010', 'Lakshmi Chouhan', 'Phanda',  23, 20, 'asha_02', '+919000000010', '+919800000002'),

  -- Village 3: Kolar (asha_03)
  ('10000000-0000-4000-8000-000000000011', 'Priya Rajput',    'Kolar',   28, 32, 'asha_03', '+919000000011', '+919800000003'),
  ('10000000-0000-4000-8000-000000000012', 'Neha Malviya',    'Kolar',   24, 26, 'asha_03', '+919000000012', '+919800000003'),
  ('10000000-0000-4000-8000-000000000013', 'Seema Tiwari',    'Kolar',   30, 37, 'asha_03', '+919000000013', '+919800000003'),
  ('10000000-0000-4000-8000-000000000014', 'Asha Sen',        'Kolar',   20, 14, 'asha_03', '+919000000014', '+919800000003'),
  ('10000000-0000-4000-8000-000000000015', 'Jyoti Parmar',    'Kolar',   26, 29, 'asha_03', '+919000000015', '+919800000003'),

  -- Village 4: Misrod (asha_04)
  ('10000000-0000-4000-8000-000000000016', 'Babita Dubey',    'Misrod',  29, 31, 'asha_04', '+919000000016', '+919800000004'),
  ('10000000-0000-4000-8000-000000000017', 'Rani Vishwakarma','Misrod',  22, 19, 'asha_04', '+919000000017', '+919800000004'),
  ('10000000-0000-4000-8000-000000000018', 'Kiran Joshi',     'Misrod',  34, 33, 'asha_04', '+919000000018', '+919800000004'),
  ('10000000-0000-4000-8000-000000000019', 'Manju Sahu',      'Misrod',  25, 25, 'asha_04', '+919000000019', '+919800000004'),
  ('10000000-0000-4000-8000-000000000020', 'Savita Jatav',    'Misrod',  27, 27, 'asha_04', '+919000000020', '+919800000004'),

  -- Village 5: Ratibad (asha_05)
  ('10000000-0000-4000-8000-000000000021', 'Shanti Baghel',   'Ratibad', 23, 21, 'asha_05', '+919000000021', '+919800000005'),
  ('10000000-0000-4000-8000-000000000022', 'Usha Solanki',    'Ratibad', 32, 38, 'asha_05', '+919000000022', '+919800000005'),
  ('10000000-0000-4000-8000-000000000023', 'Mamta Gour',      'Ratibad', 24, 17, 'asha_05', '+919000000023', '+919800000005'),
  ('10000000-0000-4000-8000-000000000024', 'Nirmala Prajapati','Ratibad',28, 30, 'asha_05', '+919000000024', '+919800000005'),
  ('10000000-0000-4000-8000-000000000025', 'Suman Rathore',   'Ratibad', 21, 15, 'asha_05', '+919000000025', '+919800000005');

-- Mix of green (15), yellow (6), and red (4) checkups
insert into checkups (mother_id, answers, risk, reason) values
  ('10000000-0000-4000-8000-000000000001', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Vitals and fetal movement are within normal range.'),
  ('10000000-0000-4000-8000-000000000002', '{"swelling": true, "headache": true, "bp_elevated": true}',           'red',    'Persistent severe headache with pedal swelling and elevated pulse requires immediate PHC evaluation.'),
  ('10000000-0000-4000-8000-000000000003', '{"swelling": false, "fatigue": false, "appetite": "good"}',          'green',  'Routine checkup normal; no warning symptoms reported.'),
  ('10000000-0000-4000-8000-000000000004', '{"swelling": true, "fatigue": true, "dizziness": false}',            'yellow', 'Mild ankle swelling and fatigue; schedule follow-up visit within 48 hours.'),
  ('10000000-0000-4000-8000-000000000005', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'All vitals stable and normal.'),
  ('10000000-0000-4000-8000-000000000006', '{"fever": true, "chills": false, "fatigue": true}',                  'yellow', 'Mild fever spike recorded on band; monitor temperature and recheck in 12 hours.'),
  ('10000000-0000-4000-8000-000000000007', '{"swelling": false, "headache": false, "nausea": "mild"}',           'green',  'Normal early-second-trimester checkup.'),
  ('10000000-0000-4000-8000-000000000008', '{"blurred_vision": true, "headache": true, "swelling": true}',      'red',    'Blurred vision, headache, and reduced SpO2 indicate possible preeclampsia risk.'),
  ('10000000-0000-4000-8000-000000000009', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Vitals and checkup responses are normal.'),
  ('10000000-0000-4000-8000-000000000010', '{"swelling": false, "dizziness": false, "fetal_movement": "normal"}','green',  'No risk indicators found.'),
  ('10000000-0000-4000-8000-000000000011', '{"dizziness": true, "pallor": true, "fatigue": true}',               'yellow', 'Signs of mild anemia and elevated resting heart rate; ASHA follow-up advised.'),
  ('10000000-0000-4000-8000-000000000012', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Stable baseline vitals and normal checkup.'),
  ('10000000-0000-4000-8000-000000000013', '{"bleeding": true, "abdominal_pain": true, "fetal_movement": "reduced"}','red', 'Vaginal bleeding with reduced fetal movement at 37 weeks; urgent referral required.'),
  ('10000000-0000-4000-8000-000000000014', '{"swelling": false, "headache": false, "mood": "good"}',             'green',  'Healthy checkup; continue routine ANC schedule.'),
  ('10000000-0000-4000-8000-000000000015', '{"swelling": true, "headache": false, "fetal_movement": "normal"}',  'yellow', 'Slight evening swelling without headache; monitor blood pressure at next visit.'),
  ('10000000-0000-4000-8000-000000000016', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Normal vitals and good sleep patterns.'),
  ('10000000-0000-4000-8000-000000000017', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'All parameters within healthy baseline.'),
  ('10000000-0000-4000-8000-000000000018', '{"shortness_of_breath": true, "spo2_low": true, "fatigue": true}',    'red',    'Low SpO2 reading combined with shortness of breath; immediate clinical review needed.'),
  ('10000000-0000-4000-8000-000000000019', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'No concerns reported.'),
  ('10000000-0000-4000-8000-000000000020', '{"anxiety": true, "sleep_poor": true, "headache": false}',          'yellow', 'Persistent sleep disturbance and antenatal stress; schedule supportive ASHA counseling.'),
  ('10000000-0000-4000-8000-000000000021', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Normal checkup and steady band readings.'),
  ('10000000-0000-4000-8000-000000000022', '{"swelling": true, "fetal_movement": "normal", "fatigue": true}',    'yellow', 'Late-pregnancy fatigue and mild edema; close monitoring ahead of delivery.'),
  ('10000000-0000-4000-8000-000000000023', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Routine ANC checkup normal.'),
  ('10000000-0000-4000-8000-000000000024', '{"swelling": false, "headache": false, "fetal_movement": "normal"}', 'green',  'Vitals stable and within personal baseline.'),
  ('10000000-0000-4000-8000-000000000025', '{"swelling": false, "headache": false, "appetite": "good"}',          'green',  'Healthy early-pregnancy checkup.');

-- Sample alerts (soft and hard across various statuses)
insert into alerts (mother_id, type, status, responded_at) values
  ('10000000-0000-4000-8000-000000000002', 'hard', 'new',            null),
  ('10000000-0000-4000-8000-000000000008', 'hard', 'escalated',      now() - interval '2 hours'),
  ('10000000-0000-4000-8000-000000000013', 'hard', 'asha_responded', now() - interval '30 minutes'),
  ('10000000-0000-4000-8000-000000000018', 'hard', 'new',            null),
  ('10000000-0000-4000-8000-000000000004', 'soft', 'asha_responded', now() - interval '4 hours'),
  ('10000000-0000-4000-8000-000000000006', 'soft', 'new',            null),
  ('10000000-0000-4000-8000-000000000011', 'soft', 'resolved',       now() - interval '1 day'),
  ('10000000-0000-4000-8000-000000000020', 'soft', 'new',            null);
