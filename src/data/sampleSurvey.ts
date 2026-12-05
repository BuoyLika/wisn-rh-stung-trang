import { ResearchSurvey, SurveyResponse } from '../types';

export const initialSampleSurvey: ResearchSurvey = {
  id: 'wisn-rh-stung-trang-2026',
  titleKm: 'ការសិក្សាអំពីតម្រូវការធនធានមនុស្សនៅមន្ទីរពេទ្យបង្អែក ហ៊ុនសែនស្ទឹងត្រង់ ដោយប្រើឧបករណ៍ (WISN)',
  titleEn: 'Workload Indicators of Staffing Need (WISN) Assessment at Hun Sen Stung Trang Referral Hospital',
  objectiveKm: 'ដើម្បីកំណត់បន្ទុកការងារជាក់ស្តែង គណនាពេលវេលាបំពេញការងារដែលមាន (AWT) និងកំណត់ស្តង់ដារពេលវេលា (Activity Standards) ក្នុងការប៉ាន់ប្រមាណតម្រូវការបុគ្គលិកសុខាភិបាលតាមផ្នែកនីមួយៗ ស្របតាមវិធីសាស្ត្រ WISN របស់អង្គការសុខភាពពិភពលោក (WHO)។',
  objectiveEn: 'To assess the actual workload, determine Available Working Time (AWT), define service standards, and estimate required health cadres at Hun Sen Stung Trang Referral Hospital using the WHO WISN methodology.',
  leadResearcherKm: 'ក្រុមការងារស្រាវជ្រាវ WISN - វិទ្យាស្ថានជាតិសុខភាពសាធារណៈ (NIPH)',
  leadResearcherEn: 'WISN Research Team - National Institute of Public Health (NIPH)',
  institutionKm: 'វិទ្យាស្ថានជាតិសុខភាពសាធារណៈ (NIPH) សហការជាមួយ មន្ទីរពេទ្យបង្អែក ហ៊ុន សែន ស្ទឹងត្រង់',
  institutionEn: 'National Institute of Public Health (NIPH) in collaboration with Hun Sen Stung Trang Referral Hospital',
  hospitalNameKm: 'មន្ទីរពេទ្យបង្អែក ហ៊ុន សែន ស្ទឹងត្រង់ ខេត្តកំពង់ចាម',
  hospitalNameEn: 'Hun Sen Stung Trang Referral Hospital, Kampong Cham Province',
  consentNoticeKm: 'ការស្ទង់មតិនេះធ្វើឡើងក្នុងគោលបំណងវាយតម្លៃបន្ទុកការងារជាក់ស្តែង និងស្វែងរកតម្រូវការបុគ្គលិកបន្ថែមនៅមន្ទីរពេទ្យបង្អែក ហ៊ុន សែន ស្ទឹងត្រង់។ រាល់ចម្លើយ និងទិន្នន័យផ្ទាល់ខ្លួនរបស់លោក/លោកស្រីនឹងត្រូវបានរក្សាការសម្ងាត់កម្រិតខ្ពស់ និងប្រើប្រាស់តែក្នុងក្របខ័ណ្ឌសិក្សាស្រាវជ្រាវ WISN ប៉ុណ្ណោះ។',
  consentNoticeEn: 'This assessment is conducted to determine the real workload and staffing requirements at Hun Sen Stung Trang Referral Hospital. All individual staff data will remain strictly confidential and solely utilized for scientific WISN workforce planning.',
  createdAt: '2026-09-21T08:00:00.000Z',
  updatedAt: '2026-11-07T16:00:00.000Z',
  sections: [
    {
      id: 'sec-staff-info',
      titleKm: 'ផ្នែកទី ១៖ ព័ត៌មានទូទៅ និងពេលវេលាបំពេញការងារ (AWT Parameters)',
      titleEn: 'Section 1: Staff Profile & Available Working Time (AWT)',
      descriptionKm: 'ព័ត៌មានសម្គាល់បុគ្គលិក មុខតំណែង ផ្នែកបម្រើការងារ និងទិន្នន័យគណនា AWT (ថ្ងៃធ្វើការ ថ្ងៃសម្រាក ច្បាប់ឈឺ)',
      descriptionEn: 'Staff identification, cadre, primary department, dual roles, and annual working time metrics',
      questionIds: [
        'interview_date',
        'interviewer_id',
        'staff_code',
        'staff_name',
        'staff_phone',
        'gender',
        'employment_status',
        'cadre',
        'primary_department',
        'has_second_dept',
        'second_department',
        'dept_time_split',
        'work_experience',
        'awt_days_week',
        'awt_hours_day',
        'awt_annual_leave',
        'awt_holidays',
        'awt_sick_leave',
        'awt_special_leave',
        'awt_training_days'
      ]
    },
    // Section: ប្រធាន និងអនុប្រធានមន្ទីរពេទ្យ (Hospital Director / Leadership)
    {
      id: 'sec-g0-director',
      titleKm: 'ក្រុម៖ ប្រធាន និងអនុប្រធានមន្ទីរពេទ្យ (Hospital Director & Leadership)',
      titleEn: 'Group: Hospital Director & Executive Leadership',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Executive clinical supervision, morning clinical briefing, management approvals, and OD/PHD coordination',
      deptCode: 'director',
      questionIds: []
    },
    // Department 1: ផ្នែកពិនិត្យជំងឺក្រៅសម្ភព និងរោគស្ត្រី (OPD OB/GYN)
    {
      id: 'sec-g-opd-obgyn',
      titleKm: 'ក្រុម៖ ផ្នែកពិគ្រោះជំងឺក្រៅសម្ភព និងរោគស្ត្រី (OPD OB/GYN Clinic)',
      titleEn: 'Group: Outpatient Obstetrics & Gynecology Clinic',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Antenatal care, family planning, cervical cancer screening, and gynecological consultations',
      deptCode: 'opd_obgyn',
      questionIds: []
    },
    // Department 2: ផ្នែកភ្នែក (Eye Clinic / Ophthalmology)
    {
      id: 'sec-g-eye',
      titleKm: 'ក្រុម៖ ផ្នែកភ្នែក (Eye Clinic / Ophthalmology)',
      titleEn: 'Group: Eye Clinic / Ophthalmology',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'General eye examination, visual acuity, slit-lamp tonometry, foreign body removal, and cataract screening',
      deptCode: 'eye',
      questionIds: []
    },
    // Group 1: OPD / ER
    {
      id: 'sec-g1-opd-er',
      titleKm: 'ក្រុមទី ១៖ ផ្នែកពិគ្រោះជំងឺក្រៅ (OPD) & សង្គ្រោះបន្ទាន់ (ER)',
      titleEn: 'Group 1: Outpatient Department (OPD) & Emergency Room (ER)',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for OPD/ER doctors, medical assistants, and nurses',
      deptCode: 'opd',
      questionIds: []
    },
    // Group 2: Inpatient Wards
    {
      id: 'sec-g2-inpatient',
      titleKm: 'ក្រុមទី ២៖ ផ្នែកជំងឺទូទៅ & ជំងឺកុមារ & របេង (Inpatient Wards)',
      titleEn: 'Group 2: Inpatient Wards (General Medicine, Pediatrics & TB)',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for General Medicine, Pediatrics, and TB wards',
      deptCode: 'ipd',
      questionIds: []
    },
    // Group 3: Maternity & GYN Ward
    {
      id: 'sec-g3-maternity',
      titleKm: 'ក្រុមទី ៣៖ ផ្នែកសម្ភព និងរោគស្ត្រីសម្រាកពេទ្យ (Maternity Ward & Delivery Room)',
      titleEn: 'Group 3: Maternity Inpatient Ward & Labor Room',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for midwives and obstetric staff',
      deptCode: 'maternity',
      questionIds: []
    },
    // Group 4: Laboratory
    {
      id: 'sec-g4-lab',
      titleKm: 'ក្រុមទី ៤៖ ផ្នែកមន្ទីរពិសោធន៍ (Laboratory)',
      titleEn: 'Group 4: Laboratory Department',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for lab technicians',
      deptCode: 'lab',
      questionIds: []
    },
    // Group 5: Imaging, Physio, Dental
    {
      id: 'sec-g5-imaging-physio-dental',
      titleKm: 'ក្រុមទី ៥៖ ផ្នែករូបភាពវេជ្ជសាស្ត្រ & ព្យាបាលដោយចលនា & មាត់ធ្មេញ',
      titleEn: 'Group 5: Imaging, Physiotherapy & Dental Clinic',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for radiology, physio, and dental staff',
      deptCode: 'imaging',
      questionIds: []
    },
    // Group 6: Pharmacy
    {
      id: 'sec-g6-pharmacy',
      titleKm: 'ក្រុមទី ៦៖ ផ្នែកឱសថស្ថាន និងឃ្លាំងឱសថ (Pharmacy & Warehouse)',
      titleEn: 'Group 6: Pharmacy & Warehouse',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for pharmacists and assistants',
      deptCode: 'pharmacy',
      questionIds: []
    },
    // Group 7: Admin & Finance
    {
      id: 'sec-g7-admin',
      titleKm: 'ក្រុមទី ៧៖ ផ្នែករដ្ឋបាល-គណនេយ្យ-បុគ្គលិក-ព័ត៌មានវិទ្យា (Admin/Finance/IT)',
      titleEn: 'Group 7: Admin, Finance, Accounting & IT',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for administrative and finance officers',
      deptCode: 'admin',
      questionIds: []
    },
    // Group 8: General Support
    {
      id: 'sec-g8-support',
      titleKm: 'ក្រុមទី ៨៖ ផ្នែកគាំទ្រទូទៅ (អ្នកបើកបរ, ដាំស្ល, អនាម័យ, សន្តិសុខ)',
      titleEn: 'Group 8: General Support (Driver, Cook, Cleaner, Security)',
      descriptionKm: 'បំពេញដោយផ្ទាល់តាមប្រភេទ៖ ១.ការងារស្នូល (Core) | ២.ការងារគាំទ្រ (CAS) | ៣.ការងាររដ្ឋបាល (IAS)',
      descriptionEn: 'Workload standards for operational support personnel',
      deptCode: 'support',
      questionIds: []
    }
  ],
  questions: [
    // Staff & AWT Profile
    {
      id: 'interview_date',
      type: 'text',
      titleKm: 'កាលបរិច្ឆេទសម្ភាសន៍',
      titleEn: 'Interview Date',
      descriptionKm: 'ថ្ងៃខែឆ្នាំសម្ភាសន៍',
      required: true,
      category: 'Profile'
    },
    {
      id: 'interviewer_id',
      type: 'text',
      titleKm: 'កូដអ្នកសម្ភាសន៍ (Interviewer ID)',
      titleEn: 'Interviewer ID',
      placeholderKm: 'ឧទាហរណ៍៖ INT-01 ឬ K001',
      required: true,
      category: 'Profile'
    },
    {
      id: 'staff_code',
      type: 'text',
      titleKm: 'កូដសម្គាល់បុគ្គលិក (Staff ID)',
      titleEn: 'Staff ID',
      placeholderKm: 'ឧទាហរណ៍៖ ST-01 ដល់ ST-50',
      required: true,
      category: 'Profile'
    },
    {
      id: 'staff_name',
      type: 'text',
      titleKm: 'ឈ្មោះបុគ្គលិក (ជាជម្រើស/Optional)',
      titleEn: 'Staff Name (Optional)',
      placeholderKm: 'អាចបំពេញ ឬមិនបំពេញដើម្បីរក្សាការសម្ងាត់',
      required: false,
      category: 'Profile'
    },
    {
      id: 'staff_phone',
      type: 'text',
      titleKm: 'លេខទូរស័ព្ទបុគ្គលិក (Phone Number)',
      titleEn: 'Staff Phone Number',
      placeholderKm: 'ឧ. 012 345 678',
      required: false,
      category: 'Profile'
    },
    {
      id: 'gender',
      type: 'single_choice',
      titleKm: '១. ភេទរបស់បុគ្គលិក',
      titleEn: 'Staff Gender',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-gen-m', labelKm: 'ប្រុស (Male)', labelEn: 'Male', value: 'Male' },
        { id: 'opt-gen-f', labelKm: 'ស្រី (Female)', labelEn: 'Female', value: 'Female' }
      ]
    },
    {
      id: 'employment_status',
      type: 'single_choice',
      titleKm: '២. ស្ថានភាពការងារ',
      titleEn: 'Employment Status',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-st1', labelKm: 'មន្ត្រីរាជការពេញសិទ្ធិ (Civil Servant)', labelEn: 'Civil Servant', value: 'Civil Servant' },
        { id: 'opt-st2', labelKm: 'បុគ្គលិកកិច្ចសន្យា (Contract Staff)', labelEn: 'Contract Staff', value: 'Contract' },
        { id: 'opt-st3', labelKm: 'បុគ្គលិកជួល (Hired Staff)', labelEn: 'Hired Staff', value: 'Hired' },
        { id: 'opt-st4', labelKm: 'បុគ្គលិកស្ម័គ្រចិត្ត (Volunteer Staff)', labelEn: 'Volunteer Staff', value: 'Volunteer' }
      ]
    },
    {
      id: 'cadre',
      type: 'single_choice',
      titleKm: '៣. មុខតំណែង/ជំនាញវិជ្ជាជីវៈ (Cadre)',
      titleEn: 'Professional Cadre',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-c-dir', labelKm: 'ប្រធាន / អនុប្រធានមន្ទីរពេទ្យ (Hospital Director / Deputy Director)', labelEn: 'Hospital Director / Deputy Director', value: 'Hospital Director' },
        { id: 'opt-c-doc', labelKm: 'វេជ្ជបណ្ឌិត (Medical Doctor)', labelEn: 'Medical Doctor', value: 'Medical Doctor' },
        { id: 'opt-c-mda', labelKm: 'គ្រូពេទ្យមធ្យម (Medical Assistant)', labelEn: 'Medical Assistant', value: 'Medical Assistant' },
        { id: 'opt-c-nur', labelKm: 'គិលានុបដ្ឋាយិកាមធ្យម (Secondary Nurse)', labelEn: 'Secondary Nurse', value: 'Secondary Nurse' },
        { id: 'opt-c-mid', labelKm: 'ឆ្មបមធ្យម (Secondary Midwife)', labelEn: 'Secondary Midwife', value: 'Secondary Midwife' },
        { id: 'opt-c-den', labelKm: 'ទន្តគិលានុបដ្ឋាយិកាមធ្យម (Dental Nurse)', labelEn: 'Dental Nurse', value: 'Dental Nurse' },
        { id: 'opt-c-pha', labelKm: 'ឱសថមធ្យម (Secondary Pharmacist)', labelEn: 'Secondary Pharmacist', value: 'Secondary Pharmacist' },
        { id: 'opt-c-pas', labelKm: 'ជំនួយការបើកថ្នាំ (Pharmacy Assistant)', labelEn: 'Pharmacy Assistant', value: 'Pharmacy Assistant' },
        { id: 'opt-c-lab', labelKm: 'មន្ទីរពិសោធន៍មធ្យម (Lab Technician)', labelEn: 'Lab Technician', value: 'Lab Technician' },
        { id: 'opt-c-phy', labelKm: 'ព្យាបាលដោយចលនា (Physiotherapist)', labelEn: 'Physiotherapist', value: 'Physiotherapist' },
        { id: 'opt-c-img', labelKm: 'វិទ្យាសាស្ត្រ/រូបភាពវេជ្ជសាស្ត្រ (Imaging Tech)', labelEn: 'Imaging Technician', value: 'Imaging Tech' },
        { id: 'opt-c-acc', labelKm: 'គណនេយ្យ (Accountant)', labelEn: 'Accountant', value: 'Accountant' },
        { id: 'opt-c-hef', labelKm: 'មូលនិធិសមធម៌ (HEF Officer)', labelEn: 'HEF Officer', value: 'HEF Officer' },
        { id: 'opt-c-drv', labelKm: 'អ្នកបើកបររថយន្តសង្គ្រោះ (Ambulance Driver)', labelEn: 'Ambulance Driver', value: 'Ambulance Driver' },
        { id: 'opt-c-cok', labelKm: 'អ្នកដាំស្ល (Hospital Cook)', labelEn: 'Hospital Cook', value: 'Hospital Cook' },
        { id: 'opt-c-sec', labelKm: 'សន្តិសុខ (Security Guard)', labelEn: 'Security Guard', value: 'Security Guard' },
        { id: 'opt-c-cln', labelKm: 'អ្នកអនាម័យ (Cleaner)', labelEn: 'Cleaner', value: 'Cleaner' }
      ]
    },
    {
      id: 'primary_department',
      type: 'single_choice',
      titleKm: '៤. ផ្នែកដែលកំពុងបម្រើការងារចម្បង (Primary Department)',
      titleEn: 'Primary Department',
      descriptionKm: 'ផ្នែកដែលលោក/លោកស្រីចំណាយពេលធ្វើការច្រើនជាងគេ',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-d-dir', labelKm: 'គណៈគ្រប់គ្រងមន្ទីរពេទ្យ (ប្រធាន / អនុប្រធានមន្ទីរពេទ្យ)', labelEn: 'Hospital Directorate', value: 'Hospital Directorate' },
        { id: 'opt-d-opd', labelKm: 'ផ្នែកពិគ្រោះជំងឺក្រៅ (OPD)', labelEn: 'Outpatient (OPD)', value: 'OPD' },
        { id: 'opt-d-er', labelKm: 'ផ្នែកសង្គ្រោះបន្ទាន់ (Emergency Room)', labelEn: 'Emergency Room (ER)', value: 'Emergency Room' },
        { id: 'opt-d-opd-obgyn', labelKm: 'ផ្នែកពិនិត្យជំងឺក្រៅសម្ភព និងរោគស្ត្រី (OPD OB/GYN)', labelEn: 'OPD OB/GYN Clinic', value: 'OPD OB/GYN' },
        { id: 'opt-d-eye', labelKm: 'ផ្នែកភ្នែក (Eye Clinic / Ophthalmology)', labelEn: 'Eye Clinic', value: 'Eye Clinic' },
        { id: 'opt-d-ipd-gm', labelKm: 'ផ្នែកជំងឺទូទៅមនុស្សចាស់ (General Medicine Ward)', labelEn: 'General Medicine Ward', value: 'General Medicine Ward' },
        { id: 'opt-d-ipd-ped', labelKm: 'ផ្នែកជំងឺកុមារ (Pediatrics Ward)', labelEn: 'Pediatrics Ward', value: 'Pediatrics Ward' },
        { id: 'opt-d-ipd-obgyn', labelKm: 'ផ្នែកសម្ភព និងរោគស្ត្រីសម្រាកពេទ្យ (Maternity Ward)', labelEn: 'Maternity Ward', value: 'Maternity Ward' },
        { id: 'opt-d-tb', labelKm: 'ផ្នែកជំងឺរបេង (TB Ward)', labelEn: 'TB Ward', value: 'TB Ward' },
        { id: 'opt-d-lab', labelKm: 'ផ្នែកមន្ទីរពិសោធន៍ (Laboratory)', labelEn: 'Laboratory', value: 'Laboratory' },
        { id: 'opt-d-pha', labelKm: 'ផ្នែកឱសថស្ថាន និងឃ្លាំងឱសថ (Pharmacy)', labelEn: 'Pharmacy', value: 'Pharmacy' },
        { id: 'opt-d-img', labelKm: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ (Imaging: X-Ray & Ultrasound)', labelEn: 'Imaging (X-Ray & Ultrasound)', value: 'Imaging' },
        { id: 'opt-d-den', labelKm: 'ផ្នែកសុខភាពមាត់ធ្មេញ (Dental Clinic)', labelEn: 'Dental Clinic', value: 'Dental Clinic' },
        { id: 'opt-d-phy', labelKm: 'ផ្នែកព្យាបាលដោយចលនា (Physiotherapy)', labelEn: 'Physiotherapy', value: 'Physiotherapy' },
        { id: 'opt-d-adm', labelKm: 'ផ្នែករដ្ឋបាល-គណនេយ្យ-បុគ្គលិក-ព័ត៌មាន (Admin & Finance)', labelEn: 'Admin & Finance', value: 'Admin & Finance' },
        { id: 'opt-d-sup', labelKm: 'ផ្នែកគាំទ្រទូទៅ (អ្នកបើកបរ/ដាំស្ល/អនាម័យ/សន្តិសុខ)', labelEn: 'General Support', value: 'General Support' }
      ]
    },
    {
      id: 'has_second_dept',
      type: 'single_choice',
      titleKm: '៥. តើលោក/លោកស្រីបម្រើការងារនៅផ្នែកបន្ទាប់បន្សំផ្សេងទៀតដែរឬទេ? (Dual Role)',
      titleEn: 'Do you serve in secondary departments? (Dual Role)',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-yn-y', labelKm: 'បាទ / ចាស (Yes)', labelEn: 'Yes', value: 'Yes' },
        { id: 'opt-yn-n', labelKm: 'ទេ (No)', labelEn: 'No', value: 'No' }
      ]
    },
    {
      id: 'second_department',
      type: 'multiple_choice',
      titleKm: 'ផ្នែកបន្ទាប់បន្សំ (Secondary Departments - អាចជ្រើសរើសបានច្រើនផ្នែក)',
      titleEn: 'Secondary Departments',
      descriptionKm: 'សូមធីកជ្រើសរើសផ្នែកទាំងអស់ដែលលោក/លោកស្រីជួយបំពេញការងារបន្ថែម',
      required: false,
      category: 'Profile',
      options: [
        { id: 'opt-sd-dir', labelKm: 'គណៈគ្រប់គ្រងមន្ទីរពេទ្យ (Hospital Directorate)', labelEn: 'Hospital Directorate', value: 'Hospital Directorate' },
        { id: 'opt-sd-opd', labelKm: 'ផ្នែកពិគ្រោះជំងឺក្រៅ (OPD)', labelEn: 'OPD', value: 'OPD' },
        { id: 'opt-sd-er', labelKm: 'ផ្នែកសង្គ្រោះបន្ទាន់ (Emergency Room)', labelEn: 'ER', value: 'Emergency Room' },
        { id: 'opt-sd-opd-obgyn', labelKm: 'ផ្នែកពិនិត្យជំងឺក្រៅសម្ភព និងរោគស្ត្រី (OPD OB/GYN)', labelEn: 'OPD OB/GYN', value: 'OPD OB/GYN' },
        { id: 'opt-sd-eye', labelKm: 'ផ្នែកភ្នែក (Eye Clinic)', labelEn: 'Eye Clinic', value: 'Eye Clinic' },
        { id: 'opt-sd-gm', labelKm: 'ផ្នែកជំងឺទូទៅមនុស្សចាស់ (General Medicine Ward)', labelEn: 'General Medicine', value: 'General Medicine Ward' },
        { id: 'opt-sd-ped', labelKm: 'ផ្នែកជំងឺកុមារ (Pediatrics Ward)', labelEn: 'Pediatrics', value: 'Pediatrics Ward' },
        { id: 'opt-sd-obgyn', labelKm: 'ផ្នែកសម្ភព និងរោគស្ត្រីសម្រាកពេទ្យ (Maternity Ward)', labelEn: 'Maternity Ward', value: 'Maternity Ward' },
        { id: 'opt-sd-tb', labelKm: 'ផ្នែកជំងឺរបេង (TB Ward)', labelEn: 'TB Ward', value: 'TB Ward' },
        { id: 'opt-sd-lab', labelKm: 'ផ្នែកមន្ទីរពិសោធន៍ (Laboratory)', labelEn: 'Laboratory', value: 'Laboratory' },
        { id: 'opt-sd-pha', labelKm: 'ផ្នែកឱសថស្ថាន និងឃ្លាំងឱសថ (Pharmacy)', labelEn: 'Pharmacy', value: 'Pharmacy' },
        { id: 'opt-sd-adm', labelKm: 'ផ្នែករដ្ឋបាល-គណនេយ្យ-បុគ្គលិក-ព័ត៌មាន (Admin & Finance)', labelEn: 'Admin & Finance', value: 'Admin & Finance' }
      ]
    },
    {
      id: 'dept_time_split',
      type: 'text',
      titleKm: '៦. តើលោក/លោកស្រីបែងចែកពេលវេលាធ្វើការរវាងផ្នែកទាំងនោះយ៉ាងដូចម្តេច?',
      titleEn: 'How do you split your working time between departments?',
      placeholderKm: 'ឧ. ព្រឹកនៅ OPD រសៀលនៅ IPD ឬ ៧០% នៅសង្គ្រោះបន្ទាន់ ៣០% នៅកុមារ',
      required: false,
      category: 'Profile'
    },
    {
      id: 'work_experience',
      type: 'single_choice',
      titleKm: '៧. បទពិសោធន៍ការងារនៅមន្ទីរពេទ្យបង្អែកស្ទឹងត្រង់',
      titleEn: 'Work Experience at RH Stung Trang',
      required: true,
      category: 'Profile',
      options: [
        { id: 'opt-exp1', labelKm: 'តិចជាង ១ ឆ្នាំ (< 1 year)', labelEn: '< 1 year', value: '< 1 year' },
        { id: 'opt-exp2', labelKm: 'ចន្លោះពី ១ ទៅ ៥ ឆ្នាំ (1 - 5 years)', labelEn: '1 - 5 years', value: '1-5 years' },
        { id: 'opt-exp3', labelKm: 'ច្រើនជាង ៥ ឆ្នាំ (> 5 years)', labelEn: '> 5 years', value: '> 5 years' }
      ]
    },
    {
      id: 'awt_days_week',
      type: 'number',
      titleKm: '៨. តើលោក/លោកស្រីធ្វើការប៉ុន្មានថ្ងៃក្នុងមួយសប្តាហ៍?',
      titleEn: 'Working days per week',
      placeholderKm: 'ឧ. ៥ ឬ ៦ ថ្ងៃ',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_hours_day',
      type: 'number',
      titleKm: '៩. តើលោក/លោកស្រីធ្វើការប៉ុន្មានម៉ោងក្នុងមួយថ្ងៃ?',
      titleEn: 'Working hours per day',
      descriptionKm: 'ចំណាំ WISN៖ រាប់តែម៉ោងធ្វើការក្នុងមន្ទីរពេទ្យរដ្ឋស្ទឹងត្រង់ប៉ុណ្ណោះ (មិនរាប់ម៉ោងគ្លីនិកឯកជនក្រៅម៉ោងទេ)',
      placeholderKm: 'ឧ. ៨ ម៉ោង (ឬវេនយាម ២៤ម៉ោង)',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_annual_leave',
      type: 'number',
      titleKm: '១០. ក្នុងមួយឆ្នាំ តើលោក/លោកស្រីឈប់សម្រាកប្រចាំឆ្នាំ (Annual Leave) ប៉ុន្មានថ្ងៃ?',
      titleEn: 'Annual Leave days per year',
      descriptionKm: 'ច្បាប់អនុញ្ញាត = ១៥ ថ្ងៃ',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_holidays',
      type: 'number',
      titleKm: '១១. ចំនួនថ្ងៃឈប់សម្រាកបុណ្យជាតិប្រចាំឆ្នាំ (Public Holidays)',
      titleEn: 'Public Holidays days per year',
      descriptionKm: 'ស្តង់ដាររាជរដ្ឋាភិបាល = ២២ ថ្ងៃ',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_sick_leave',
      type: 'number',
      titleKm: '១២. ក្នុងមួយឆ្នាំ តើលោក/លោកស្រីសុំច្បាប់ឈឺ (Sick Leave) ជាមធ្យមប៉ុន្មានថ្ងៃ?',
      titleEn: 'Sick Leave days per year',
      placeholderKm: 'ឧ. ០ ដល់ ៥ ថ្ងៃ',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_special_leave',
      type: 'number',
      titleKm: '១៣. ក្នុងមួយឆ្នាំ តើមានការសុំច្បាប់ធុរៈផ្ទាល់ខ្លួន (Special Leave) ប៉ុន្មានថ្ងៃ?',
      titleEn: 'Special Leave days per year',
      placeholderKm: 'ឧ. ០ ដល់ ៣ ថ្ងៃ',
      required: true,
      category: 'AWT'
    },
    {
      id: 'awt_training_days',
      type: 'text',
      titleKm: '១៤. ក្នុងមួយឆ្នាំ តើលោក/លោកស្រីបានចូលរួមវគ្គបណ្តុះបណ្តាល (Training) ប៉ុន្មានថ្ងៃ?',
      titleEn: 'Training days per year',
      placeholderKm: 'ឧ. ៧ ថ្ងៃ ឬ ប្រជុំ RRT 48h',
      required: true,
      category: 'AWT'
    }
  ]
};

// Seeded empirical data from Hun Sen Stung Trang Referral Hospital
export const sampleMockResponses: SurveyResponse[] = [
  {
    id: 'RESP-ST-001',
    surveyId: 'wisn-rh-stung-trang-2026',
    submittedAt: '2026-11-05T08:30:00.000Z',
    completionTimeSeconds: 180,
    interviewerId: 'K001',
    staffCode: '001',
    staffName: 'ជា ចិន្តាម្នី',
    staffPhone: '099381926',
    primaryDepartment: 'TB Ward',
    cadre: 'Secondary Nurse',
    answers: {
      'interview_date': '2026-09-21',
      'interviewer_id': 'K001',
      'staff_code': '001',
      'staff_name': 'ជា ចិន្តាម្នី',
      'staff_phone': '099381926',
      'gender': 'Male',
      'employment_status': 'Civil Servant',
      'cadre': 'Secondary Nurse',
      'primary_department': 'TB Ward',
      'has_second_dept': 'Yes',
      'second_department': ['OPD', 'Emergency Room', 'General Medicine Ward', 'Pediatrics Ward', 'Laboratory', 'Admin & Finance'],
      'dept_time_split': '៩៥%នៅផ្នែកជំងឺទូទៅ',
      'work_experience': '> 5 years',
      'awt_days_week': 6,
      'awt_hours_day': 24,
      'awt_annual_leave': 0,
      'awt_holidays': 22,
      'awt_sick_leave': 0,
      'awt_special_leave': 0,
      'awt_training_days': 'ប្រជុំRRT 48h',
      'er_resus_time': '30min',
      'er_poison_time': 'ពស់ចឹក៣០នាទី, ពុលចំណី១ម៉ោង',
      'er_traffic_suture_time': '30min',
      'referral_escort_time': '2h',
      'nur_vital_cases': '90នាក់',
      'nur_vital_time': '3min',
      'nur_inject_cases': '90នាក់',
      'nur_inject_time': '5min',
      'nur_wound_cases': '5min',
      'nur_wound_time': '20min',
      'opd_morning_meet': '15min',
      'opd_ipc_clean': '5min',
      'opd_monthly_meet': '1:30min',
      'opd_attendance': '2min',
      'opd_logbook_time': '5min',
      'opd_referral_form': '5min',
      'opd_hef_nssf': '3min',
      'opd_drug_order': '5min',
      'opd_autoclave': '10min',
      'ipd_ward_round': '30min',
      'ipd_admission_cases': '20នាក់',
      'ipd_admission_time': '10min',
      'ped_diarrhea_cases': '250',
      'ped_diarrhea_time': '10min',
      'ped_pneumonia_time': '10min',
      'ped_sam_time': '5min',
      'ipd_inject_cases': 'បញ្ជូនទៅពេទ្យខេត្ត',
      'ipd_inject_time': '5min',
      'ipd_dengue_time': '5min',
      'lab_blood_draw_time': '2min',
      'lab_serology_time': '2min',
      'lab_urinalysis_time': '2min',
      'lab_result_release_time': '2min',
      'ipd_handover': '15min',
      'ipd_standby_night': '20min'
    },
    customTasks: [
      { id: 'ct-1', name: 'រៀបចំឯកសារជំងឺចេញ', category: 'cas', cases: '1', period: 'Per Day', mins: '5min' },
      { id: 'ct-2', name: 'ដឹកជញ្ជូនឈាមទៅកាន់មន្ទីរពិសោធន៍', category: 'cas', cases: '5', period: 'Per Day', mins: '3min' },
      { id: 'ct-3', name: 'តេស្ត Gly ជួសចុងដៃ', category: 'cas', cases: '10', period: 'Per Day', mins: '2min' },
      { id: 'ct-4', name: 'តេស្ត Gly semiauto', category: 'cas', cases: '10', period: 'Per Day', mins: '15min' },
      { id: 'ct-5', name: 'Test Chol Total', category: 'cas', cases: '10', period: 'Per Day', mins: '15min' },
      { id: 'ct-6', name: 'Test Urea', category: 'cas', cases: '10', period: 'Per Day', mins: '15' },
      { id: 'ct-7', name: 'Test Crea', category: 'cas', cases: '10', period: 'Per Day', mins: '15min' },
      { id: 'ct-8', name: 'Test Acid', category: 'cas', cases: '10', period: 'Per Day', mins: '15min' },
      { id: 'ct-9', name: 'Test GPT', category: 'cas', cases: '10', period: 'Per Day', mins: '15min' },
      { id: 'ct-10', name: 'ABO Group', category: 'cas', cases: '1', period: 'Per Day', mins: '3min' }
    ]
  },
  {
    id: 'RESP-ST-002',
    surveyId: 'wisn-rh-stung-trang-2026',
    submittedAt: '2026-11-05T09:10:00.000Z',
    completionTimeSeconds: 210,
    interviewerId: 'K001',
    staffCode: '003',
    staffName: 'ជា ដាលី',
    staffPhone: '069997570',
    primaryDepartment: 'Emergency Room',
    cadre: 'Medical Assistant',
    answers: {
      'interview_date': '2026-11-04',
      'interviewer_id': 'K001',
      'staff_code': '003',
      'staff_name': 'ជា ដាលី',
      'staff_phone': '069997570',
      'gender': 'Male',
      'employment_status': 'Civil Servant',
      'cadre': 'Medical Assistant',
      'primary_department': 'Emergency Room',
      'has_second_dept': 'Yes',
      'second_department': ['OPD', 'Emergency Room', 'General Medicine Ward', 'Pediatrics Ward', 'Eye Clinic'],
      'work_experience': '> 5 years',
      'awt_days_week': 6,
      'awt_hours_day': 24,
      'awt_annual_leave': 0,
      'awt_holidays': 22,
      'awt_sick_leave': 0,
      'awt_special_leave': 0,
      'awt_training_days': 'ភាពជាអ្នកដឹកនាំ 48h',
      'eye_consult_time': '15min',
      'opd_consult_time': '10min',
      'opd_ncd_time': '30min',
      'er_resus_time': '10min',
      'er_poison_time': '30min',
      'referral_escort_time': '2h',
      'opd_morning_meet': '15min',
      'opd_ipc_clean': '5min',
      'opd_monthly_meet': '2min',
      'opd_logbook_time': '3min',
      'opd_referral_form': '2min',
      'opd_hef_nssf': '1min',
      'opd_drug_order': '35min',
      'opd_autoclave': '1min',
      'ipd_ward_round': '10min',
      'ipd_admission_time': '5min',
      'ped_diarrhea_time': '10min',
      'ped_pneumonia_time': '5min',
      'ipd_discharge_sum': '10min',
      'ipd_handover': '5min'
    },
    customTasks: [
      { id: 'ct-11', name: 'ពិគ្រោះ និងចេញវេជ្ជបញ្ជាជំងឺក្រៅទូទៅផ្នែកភ្នែក', category: 'core', cases: '60', period: 'Per Year', mins: '15min' },
      { id: 'ct-12', name: 'រៀនភាពជាអ្នកដឹកនាំ 3h/week', category: 'ias', cases: '4', period: 'Per Week', mins: '3h' }
    ]
  },
  {
    id: 'RESP-ST-003',
    surveyId: 'wisn-rh-stung-trang-2026',
    submittedAt: '2026-11-05T09:45:00.000Z',
    completionTimeSeconds: 240,
    interviewerId: 'K001',
    staffCode: '004',
    staffName: 'បុិច ស៊ីណាត',
    staffPhone: '092239635',
    primaryDepartment: 'Maternity Ward',
    cadre: 'Secondary Midwife',
    answers: {
      'interview_date': '2026-11-04',
      'interviewer_id': 'K001',
      'staff_code': '004',
      'staff_name': 'បុិច ស៊ីណាត',
      'staff_phone': '092239635',
      'gender': 'Female',
      'employment_status': 'Civil Servant',
      'cadre': 'Secondary Midwife',
      'primary_department': 'Maternity Ward',
      'has_second_dept': 'Yes',
      'second_department': ['General Medicine Ward', 'OPD OB/GYN'],
      'dept_time_split': '៣០% នៅផ្នែកជំងឺទូទៅ',
      'work_experience': '> 5 years',
      'awt_days_week': 2,
      'awt_hours_day': 26,
      'awt_annual_leave': 0,
      'awt_holidays': 22,
      'awt_sick_leave': 0,
      'awt_special_leave': 0,
      'awt_training_days': 'ការពន្យារកំណើត 3day',
      'mat_normal_deliv_time': '1h',
      'mat_vacuum_deliv_time': '30min',
      'mat_skin_to_skin_time': '1:30h',
      'mat_neo_resus_time': '15min',
      'mat_pph_time': '1h',
      'mat_pnc_time': '20min',
      'mat_fp_time': '40min',
      'mat_via_time': '30min',
      'mat_anc_cases': '15',
      'mat_anc_time': '30min',
      'mat_partograph_time': '30min',
      'mat_episiotomy_time': '10min',
      'mat_handover': '30min',
      'mat_ipc_clean': '15min',
      'mat_birth_log': '30min',
      'mat_sterilize_packs': '10min',
      'mat_supply_order': '30min'
    },
    customTasks: [
      { id: 'ct-13', name: 'PMCTC', category: 'cas', cases: '1', period: 'Per Month', mins: '20min' },
      { id: 'ct-14', name: 'ពិនិត្យជំងឺក្រៅសម្ភព និងរោគស្រ្តី', category: 'core', cases: '10', period: 'Per Day', mins: '4:30min' }
    ]
  }
];
