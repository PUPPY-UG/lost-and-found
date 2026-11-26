import {
  User,
  Category,
  CampusLocation,
  LostItem,
  FoundItem,
  Claim,
  ItemMatch,
  Handover,
  NotificationItem,
  AuditLog,
  PublicStats,
  StudentDashboardSummary,
  AdminAnalytics,
  ItemStatus,
  ClaimStatus,
} from '../types';

interface StoredUser extends User {
  password: string;
}

interface DbState {
  users: StoredUser[];
  categories: Category[];
  locations: CampusLocation[];
  lostItems: LostItem[];
  foundItems: FoundItem[];
  matches: ItemMatch[];
  claims: Claim[];
  handovers: Handover[];
  notifications: NotificationItem[];
  auditLogs: AuditLog[];
}

const STORAGE_KEY = 'unifind_client_db_v1';
const TOKEN_PREFIX = 'unifind_local_token:';

function nowIso(): string {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}

function daysAgoIso(days: number): string {
  const d = new Date(Date.now() - days * 86400000);
  return d.toISOString().replace('T', ' ').slice(0, 19);
}

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

function createInitialState(): DbState {
  const created30 = daysAgoIso(30);
  const created2 = daysAgoIso(2);
  const created1 = daysAgoIso(1);
  const created6 = daysAgoIso(6);
  const updatedNow = nowIso();

  const categories: Category[] = [
    { id: 'cat_electronics', name: 'Electronics', description: 'General electrical devices, chargers, power banks, headphones', icon: 'Cpu', status: 'active' },
    { id: 'cat_phones', name: 'Mobile Phones', description: 'Smartphones, feature phones, cellular devices', icon: 'Smartphone', status: 'active' },
    { id: 'cat_laptops', name: 'Laptops', description: 'Notebooks, MacBooks, gaming laptops, chargers', icon: 'Laptop', status: 'active' },
    { id: 'cat_tablets', name: 'Tablets', description: 'iPads, Android tablets, e-readers', icon: 'Tablet', status: 'active' },
    { id: 'cat_student_ids', name: 'Student IDs', description: 'Campus ID cards, library passes, access badges', icon: 'CreditCard', status: 'active' },
    { id: 'cat_books', name: 'Books', description: 'Textbooks, library books, novels, course readers', icon: 'Book', status: 'active' },
    { id: 'cat_wallets', name: 'Wallets', description: 'Wallets, purses, money clips, cardholders', icon: 'Wallet', status: 'active' },
    { id: 'cat_keys', name: 'Keys', description: 'Hostel keys, car keys, locker keys, keychains', icon: 'Key', status: 'active' },
    { id: 'cat_bags', name: 'Bags', description: 'Backpacks, tote bags, laptop bags, gym sacks', icon: 'ShoppingBag', status: 'active' },
    { id: 'cat_clothing', name: 'Clothing', description: 'Jackets, hoodies, caps, scarves, lab coats', icon: 'Shirt', status: 'active' },
    { id: 'cat_jewellery', name: 'Jewellery', description: 'Watches, rings, necklaces, bracelets', icon: 'Watch', status: 'active' },
    { id: 'cat_academic', name: 'Academic Materials', description: 'Calculators, lab manuals, drawing boards, notebooks', icon: 'GraduationCap', status: 'active' },
    { id: 'cat_documents', name: 'Documents', description: 'Passports, certificates, examination slips, files', icon: 'FileText', status: 'active' },
    { id: 'cat_accessories', name: 'Accessories', description: 'Glasses, sunglasses, umbrellas, water bottles', icon: 'Glasses', status: 'active' },
    { id: 'cat_other', name: 'Other', description: 'Miscellaneous campus items', icon: 'HelpCircle', status: 'active' },
  ];

  const locations: CampusLocation[] = [
    { id: 'loc_library', name: 'Main Library', description: 'Central campus library & study cubicles', zone: 'Academic Zone', status: 'active' },
    { id: 'loc_ict_lab', name: 'ICT Laboratory', description: 'Computing center & software research labs', zone: 'Science & Tech', status: 'active' },
    { id: 'loc_block_a', name: 'Lecture Block A', description: 'Undergraduate lecture halls A1 - A10', zone: 'Academic Zone', status: 'active' },
    { id: 'loc_block_b', name: 'Lecture Block B', description: 'Postgraduate & seminar rooms B1 - B8', zone: 'Academic Zone', status: 'active' },
    { id: 'loc_theatre', name: 'Main Lecture Theatre', description: '500-seat university auditorium', zone: 'Central Zone', status: 'active' },
    { id: 'loc_cafeteria', name: 'University Cafeteria', description: 'Main dining hall & food court', zone: 'Student Services', status: 'active' },
    { id: 'loc_admin', name: 'Administration Block', description: 'Registrar, Dean of Students & Finance', zone: 'Admin Zone', status: 'active' },
    { id: 'loc_hostels', name: 'Student Hostels / Hall', description: 'Campus residential halls & common rooms', zone: 'Residential Zone', status: 'active' },
    { id: 'loc_sports', name: 'Sports Ground & Pavilion', description: 'Athletics track, gymnasium, soccer field', zone: 'Sports Zone', status: 'active' },
    { id: 'loc_parking', name: 'Main Parking Area', description: 'North campus staff & student vehicle parking', zone: 'Perimeter', status: 'active' },
    { id: 'loc_science_lab', name: 'Science Complex Laboratories', description: 'Chemistry, Physics & Biology wet labs', zone: 'Science & Tech', status: 'active' },
    { id: 'loc_student_center', name: 'Student Union Center', description: 'Clubs, student lounge, recreation hall', zone: 'Student Services', status: 'active' },
  ];

  const users: StoredUser[] = [
    {
      id: 'usr_admin',
      full_name: 'Dr. Michael Sterling',
      student_staff_id: 'ADM-2024-001',
      email: 'admin@campus.edu',
      phone: '+1 (555) 019-2831',
      password: 'admin123',
      role: 'admin',
      account_status: 'active',
      department: 'Campus Administration & Dean of Students',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
    {
      id: 'usr_officer',
      full_name: 'Officer Raymond Vance',
      student_staff_id: 'SEC-2024-004',
      email: 'security@campus.edu',
      phone: '+1 (555) 019-5520',
      password: 'officer123',
      role: 'officer',
      account_status: 'active',
      department: 'Campus Security & Lost Property Desk',
      avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
    {
      id: 'usr_alex',
      full_name: 'Alex Kim',
      student_staff_id: 'STU-2024-8891',
      email: 'alex.kim@campus.edu',
      phone: '+1 (555) 019-3829',
      password: 'student123',
      role: 'student',
      account_status: 'active',
      department: 'Computer Science & Software Eng',
      avatar_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
    {
      id: 'usr_sarah',
      full_name: 'Sarah Chen',
      student_staff_id: 'STU-2024-5120',
      email: 'sarah.chen@campus.edu',
      phone: '+1 (555) 019-7411',
      password: 'student123',
      role: 'student',
      account_status: 'active',
      department: 'Electrical & Electronics Engineering',
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
    {
      id: 'usr_marcus',
      full_name: 'Marcus Johnson',
      student_staff_id: 'STU-2024-3312',
      email: 'marcus.johnson@campus.edu',
      phone: '+1 (555) 019-8832',
      password: 'student123',
      role: 'student',
      account_status: 'active',
      department: 'School of Business & Finance',
      avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
    {
      id: 'usr_emily',
      full_name: 'Emily Davis',
      student_staff_id: 'STU-2024-7744',
      email: 'emily.davis@campus.edu',
      phone: '+1 (555) 019-4190',
      password: 'student123',
      role: 'student',
      account_status: 'active',
      department: 'Faculty of Health Sciences',
      avatar_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
      created_at: created30,
    },
  ];

  const lostItems: LostItem[] = [
    {
      id: 'lost_01',
      item_reference: 'LOST-2026-0001',
      reporter_id: 'usr_sarah',
      category_id: 'cat_laptops',
      item_name: 'HP Pavilion 15 Laptop (Dark Gray)',
      description: '15-inch HP laptop in dark gray/black case. Has a GitHub and React sticker on the lid. Left near the 2nd floor library study carrels.',
      color: 'Black',
      date_lost: '2026-08-25',
      approximate_time: '14:30',
      location_id: 'loc_library',
      additional_info: 'Serial number ends with 8829. Contains CS thesis notes on desktop.',
      contact_phone: '+1 (555) 019-7411',
      image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
      status: 'Possible Match',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'lost_02',
      item_reference: 'LOST-2026-0002',
      reporter_id: 'usr_marcus',
      category_id: 'cat_wallets',
      item_name: 'Fossil Brown Leather Bi-fold Wallet',
      description: 'Brown leather wallet lost during evening workout at the sports bleachers. Contains student ID and transit pass.',
      color: 'Brown',
      date_lost: '2026-08-24',
      approximate_time: '18:15',
      location_id: 'loc_sports',
      additional_info: 'Has Marcus Johnson student card inside and small copper coin.',
      contact_phone: '+1 (555) 019-8832',
      image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
      status: 'Possible Match',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'lost_03',
      item_reference: 'LOST-2026-0003',
      reporter_id: 'usr_alex',
      category_id: 'cat_phones',
      item_name: 'iPhone 14 Pro (Space Gray)',
      description: 'Apple iPhone 14 Pro 128GB in clear shockproof case. Lost during Software Architecture class in Lecture Block A.',
      color: 'Space Gray',
      date_lost: '2026-08-26',
      approximate_time: '10:45',
      location_id: 'loc_block_a',
      additional_info: 'Lock screen wallpaper is Mt. Fuji at sunset. IMEI ending in 4109.',
      contact_phone: '+1 (555) 019-3829',
      image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
      status: 'Lost',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'lost_04',
      item_reference: 'LOST-2026-0004',
      reporter_id: 'usr_emily',
      category_id: 'cat_student_ids',
      item_name: 'University Student ID Card - Emily Davis',
      description: 'Official campus photo ID card for Health Sciences faculty with blue university lanyard attached.',
      color: 'Blue',
      date_lost: '2026-08-25',
      approximate_time: '12:20',
      location_id: 'loc_cafeteria',
      additional_info: 'Student ID: STU-2024-7744',
      contact_phone: '+1 (555) 019-4190',
      image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
      status: 'Claim Approved',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'lost_05',
      item_reference: 'LOST-2026-0005',
      reporter_id: 'usr_alex',
      category_id: 'cat_electronics',
      item_name: 'Kingston 64GB DataTraveler USB Drive',
      description: 'Silver metallic Kingston USB 3.0 flash drive with a small red string tied to the keychain hole.',
      color: 'Silver',
      date_lost: '2026-08-20',
      approximate_time: '16:00',
      location_id: 'loc_ict_lab',
      additional_info: 'Contains AI coursework repository and Linux ISO.',
      contact_phone: '+1 (555) 019-3829',
      image_url: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=600&auto=format&fit=crop&q=80',
      status: 'Returned',
      created_at: created2,
      updated_at: updatedNow,
    },
  ];

  const foundItems: FoundItem[] = [
    {
      id: 'found_01',
      item_reference: 'FOUND-2026-0001',
      reporter_id: 'usr_alex',
      category_id: 'cat_laptops',
      item_name: 'HP Pavilion Laptop (Dark Finish)',
      description: 'Found dark gray HP laptop left on a study desk on Level 2 of Main Library near quiet zone.',
      color: 'Black',
      date_found: '2026-08-25',
      approximate_time: '15:10',
      location_id: 'loc_library',
      current_storage_location: 'Central Security Office - Locker B4',
      is_handed_to_security: 1,
      additional_notes: 'Tech stickers on top cover (React logo). Power cable included.',
      is_valuable: 1,
      image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
      status: 'Under Verification',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'found_02',
      item_reference: 'FOUND-2026-0002',
      reporter_id: 'usr_alex',
      category_id: 'cat_wallets',
      item_name: 'Brown Leather Bi-fold Wallet',
      description: 'Found leather wallet on the lower tier bleachers of the campus sports ground after evening matches.',
      color: 'Brown',
      date_found: '2026-08-24',
      approximate_time: '19:00',
      location_id: 'loc_sports',
      current_storage_location: 'Sports Pavilion Lost & Found Box',
      is_handed_to_security: 1,
      additional_notes: 'Contains student identification card and small cash notes.',
      is_valuable: 1,
      image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
      status: 'Found',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'found_03',
      item_reference: 'FOUND-2026-0003',
      reporter_id: 'usr_sarah',
      category_id: 'cat_student_ids',
      item_name: 'Campus Student ID Card with Blue Lanyard',
      description: 'Found student ID card on table near salad bar in main university cafeteria.',
      color: 'Blue',
      date_found: '2026-08-25',
      approximate_time: '13:00',
      location_id: 'loc_cafeteria',
      current_storage_location: 'Cafeteria Manager Office / Security Front Desk',
      is_handed_to_security: 1,
      additional_notes: 'Name on card: Emily Davis (Health Sciences).',
      is_valuable: 0,
      image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
      status: 'Claim Approved',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'found_04',
      item_reference: 'FOUND-2026-0004',
      reporter_id: 'usr_officer',
      category_id: 'cat_keys',
      item_name: 'Toyota Car Key with Navy Blue Lanyard',
      description: 'Found set of vehicle keys with electronic remote fob and gym tag in Parking Zone B.',
      color: 'Black',
      date_found: '2026-08-26',
      approximate_time: '09:00',
      location_id: 'loc_parking',
      current_storage_location: 'Central Security Office - Key Cabinet #12',
      is_handed_to_security: 1,
      additional_notes: 'Has a small silver whistle attached to the ring.',
      is_valuable: 1,
      image_url: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80',
      status: 'Found',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'found_05',
      item_reference: 'FOUND-2026-0005',
      reporter_id: 'usr_officer',
      category_id: 'cat_bags',
      item_name: 'North Face Black Commuter Backpack',
      description: 'Found black nylon backpack left in the Student Center lounge 1st floor.',
      color: 'Black',
      date_found: '2026-08-23',
      approximate_time: '17:30',
      location_id: 'loc_student_center',
      current_storage_location: 'Central Security Office - Storage Room A',
      is_handed_to_security: 1,
      additional_notes: 'Contains engineering textbooks and stainless steel tumbler.',
      is_valuable: 0,
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
      status: 'Found',
      created_at: created2,
      updated_at: updatedNow,
    },
    {
      id: 'found_06',
      item_reference: 'FOUND-2026-0006',
      reporter_id: 'usr_officer',
      category_id: 'cat_electronics',
      item_name: 'Kingston 64GB Metal USB Flash Drive',
      description: 'Found plugged into Computer Station #14 in ICT Laboratory.',
      color: 'Silver',
      date_found: '2026-08-20',
      approximate_time: '17:00',
      location_id: 'loc_ict_lab',
      current_storage_location: 'Central Security Office - Archive Bin 3',
      is_handed_to_security: 1,
      additional_notes: 'Red thread tied to loop.',
      is_valuable: 0,
      image_url: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=600&auto=format&fit=crop&q=80',
      status: 'Returned',
      created_at: created2,
      updated_at: updatedNow,
    },
  ];

  const matches: ItemMatch[] = [
    {
      id: 'match_01',
      lost_item_id: 'lost_01',
      found_item_id: 'found_01',
      match_score: 94,
      match_breakdown: JSON.stringify({ category: 100, location: 100, color: 100, date: 90, description: 80 }),
      match_reason: 'Matching category (Laptops) • Found in same campus location (Main Library) • Matching color (Black) • Reported within close timeframe',
      status: 'Claimed',
      created_at: created1,
    },
    {
      id: 'match_02',
      lost_item_id: 'lost_02',
      found_item_id: 'found_02',
      match_score: 92,
      match_breakdown: JSON.stringify({ category: 100, location: 100, color: 100, date: 90, description: 75 }),
      match_reason: 'Matching category (Wallets) • Found in same campus location (Sports Ground) • Matching color (Brown)',
      status: 'Suggested',
      created_at: created1,
    },
    {
      id: 'match_03',
      lost_item_id: 'lost_04',
      found_item_id: 'found_03',
      match_score: 96,
      match_breakdown: JSON.stringify({ category: 100, location: 100, color: 100, date: 100, description: 85 }),
      match_reason: 'Matching category (Student IDs) • Found in same campus location (Cafeteria) • Matching color (Blue)',
      status: 'Confirmed',
      created_at: created1,
    },
  ];

  const claims: Claim[] = [
    {
      id: 'claim_01',
      claim_reference: 'CLAIM-2026-00451',
      found_item_id: 'found_01',
      lost_item_id: 'lost_01',
      claimant_id: 'usr_sarah',
      ownership_evidence: 'The laptop serial is 5CD8829K91. It has a sticker of the React atom logo and GitHub Octocat on the top shell. The desktop wallpaper is an anime artwork.',
      identifying_marks: 'Small scratch near HDMI port on left edge. Dual-boot Ubuntu/Windows 11.',
      purchase_info: 'Purchased at University Campus Tech Store, August 2024 (Invoice #CS-44910).',
      status: 'Under Review',
      reviewed_by: 'usr_admin',
      reviewed_at: null,
      admin_notes: 'Evidence matches found item sticker description. Ready for final approval.',
      created_at: created1,
      updated_at: updatedNow,
    },
    {
      id: 'claim_02',
      claim_reference: 'CLAIM-2026-00452',
      found_item_id: 'found_03',
      lost_item_id: 'lost_04',
      claimant_id: 'usr_emily',
      ownership_evidence: 'My student ID card #STU-2024-7744 with Faculty of Health Sciences emblem and blue university lanyard.',
      identifying_marks: 'Has a small heart sticker on the back plastic card protector.',
      purchase_info: 'Issued by Campus Registrar Office.',
      status: 'Approved',
      reviewed_by: 'usr_admin',
      reviewed_at: '2026-08-26 11:30:00',
      admin_notes: 'Verified identity and student records match perfectly. Collection pass authorized.',
      created_at: created1,
      updated_at: updatedNow,
    },
    {
      id: 'claim_03',
      claim_reference: 'CLAIM-2026-00450',
      found_item_id: 'found_06',
      lost_item_id: 'lost_05',
      claimant_id: 'usr_alex',
      ownership_evidence: 'Silver Kingston USB drive with red string loop. Contains folder labeled /CS302_Projects and AlexKim_Resume.pdf.',
      identifying_marks: 'Engraved 64GB DT50 on back casing.',
      purchase_info: 'Bought online Amazon.',
      status: 'Approved',
      reviewed_by: 'usr_officer',
      reviewed_at: '2026-08-21 14:00:00',
      admin_notes: 'Folder contents confirmed by security officer.',
      created_at: created1,
      updated_at: updatedNow,
    },
  ];

  const handovers: Handover[] = [
    {
      id: 'hand_01',
      handover_reference: 'HAND-2026-0001',
      claim_id: 'claim_03',
      found_item_id: 'found_06',
      recipient_id: 'usr_alex',
      officer_id: 'usr_officer',
      handover_date: '2026-08-21',
      handover_time: '15:30',
      id_verified: 1,
      status: 'Completed',
      notes: 'Physical student ID verified (Alex Kim - STU-2024-8891). Student verified contents of USB drive on officer terminal before signing.',
      signature_name: 'Alex Kim',
      created_at: created6,
    },
  ];

  const notifications: NotificationItem[] = [
    {
      id: 'notif_01',
      user_id: 'usr_sarah',
      title: 'Possible Match Found (94%)',
      message: 'A found HP Pavilion Laptop at Main Library matches your lost report #LOST-2026-0001.',
      notification_type: 'match',
      link: '/items/found/found_01',
      is_read: 0,
      created_at: created1,
    },
    {
      id: 'notif_02',
      user_id: 'usr_emily',
      title: 'Claim Approved — Ready for Collection',
      message: 'Your claim #CLAIM-2026-00452 for "Student ID Card" has been approved! Please visit the security desk with reference #CLAIM-2026-00452.',
      notification_type: 'claim_status',
      link: '/dashboard/claims',
      is_read: 0,
      created_at: created1,
    },
    {
      id: 'notif_03',
      user_id: 'usr_marcus',
      title: 'Possible Match Detected (92%)',
      message: 'A found Brown Leather Bi-fold Wallet at Sports Ground matches your lost report #LOST-2026-0002.',
      notification_type: 'match',
      link: '/items/found/found_02',
      is_read: 1,
      created_at: created1,
    },
    {
      id: 'notif_04',
      user_id: 'usr_alex',
      title: 'Item Successfully Recovered!',
      message: 'Your item "Kingston 64GB Metal USB Flash Drive" has been officially handed over to you (Handover Ref: #HAND-2026-0001).',
      notification_type: 'handover',
      link: '/dashboard/claims',
      is_read: 1,
      created_at: created1,
    },
  ];

  const auditLogs: AuditLog[] = [
    {
      id: 'audit_01',
      user_id: 'usr_sarah',
      user_name: 'Sarah Chen',
      action: 'REPORT_LOST',
      entity_type: 'lost_item',
      entity_id: 'lost_01',
      description: 'Reported lost item #LOST-2026-0001: HP Pavilion 15 Laptop',
      created_at: created2,
    },
    {
      id: 'audit_02',
      user_id: 'usr_alex',
      user_name: 'Alex Kim',
      action: 'REPORT_FOUND',
      entity_type: 'found_item',
      entity_id: 'found_01',
      description: 'Reported found item #FOUND-2026-0001: HP Pavilion Laptop at Main Library',
      created_at: created2,
    },
    {
      id: 'audit_03',
      user_id: 'usr_sarah',
      user_name: 'Sarah Chen',
      action: 'SUBMIT_CLAIM',
      entity_type: 'claim',
      entity_id: 'claim_01',
      description: 'Submitted ownership claim #CLAIM-2026-00451 for item #FOUND-2026-0001',
      created_at: created2,
    },
    {
      id: 'audit_04',
      user_id: 'usr_admin',
      user_name: 'Dr. Michael Sterling',
      action: 'CLAIM_APPROVED',
      entity_type: 'claim',
      entity_id: 'claim_02',
      description: 'Approved claim #CLAIM-2026-00452 for Student ID Card (Emily Davis)',
      created_at: created2,
    },
    {
      id: 'audit_05',
      user_id: 'usr_officer',
      user_name: 'Officer Raymond Vance',
      action: 'ITEM_HANDOVER',
      entity_type: 'handover',
      entity_id: 'hand_01',
      description: 'Handover #HAND-2026-0001 completed for Kingston USB drive to Alex Kim',
      created_at: created2,
    },
  ];

  return {
    users,
    categories,
    locations,
    lostItems,
    foundItems,
    matches,
    claims,
    handovers,
    notifications,
    auditLogs,
  };
}

function loadDb(): DbState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as DbState;
    }
  } catch {
    // Fallback to fresh seed if storage is corrupted
  }
  const initial = createInitialState();
  saveDb(initial);
  return initial;
}

function saveDb(db: DbState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function stripPassword(u: StoredUser): User {
  const { password: _p, ...user } = u;
  return user;
}

function requireAuthUser(db: DbState): StoredUser {
  const token = localStorage.getItem('unifind_token') || '';
  if (!token.startsWith(TOKEN_PREFIX)) {
    throw new Error('Authentication required. Please sign in.');
  }
  const userId = token.slice(TOKEN_PREFIX.length);
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    throw new Error('Session expired. Please sign in again.');
  }
  return user;
}

function addAudit(db: DbState, user: User | null, action: string, entityType: string, entityId: string | null, description: string) {
  db.auditLogs.unshift({
    id: uid('audit'),
    user_id: user?.id ?? null,
    user_name: user?.full_name ?? 'System',
    action,
    entity_type: entityType,
    entity_id: entityId,
    description,
    ip_address: '127.0.0.1',
    created_at: nowIso(),
  });
}

function computeMatchScore(
  lost: LostItem,
  found: FoundItem,
  categories: Category[],
  locations: CampusLocation[]
): { score: number; breakdown: Record<string, number>; reason: string } {
  const catScore = lost.category_id === found.category_id ? 100 : 0;
  const locScore = lost.location_id === found.location_id ? 100 : 20;
  const colorScore =
    lost.color.trim().toLowerCase() === found.color.trim().toLowerCase()
      ? 100
      : lost.color.toLowerCase().includes(found.color.toLowerCase()) ||
          found.color.toLowerCase().includes(lost.color.toLowerCase())
        ? 60
        : 0;

  const daysDiff = Math.abs(
    (new Date(lost.date_lost).getTime() - new Date(found.date_found).getTime()) / 86400000
  );
  const dateScore = Number.isNaN(daysDiff) ? 50 : daysDiff <= 1 ? 100 : daysDiff <= 3 ? 85 : daysDiff <= 7 ? 60 : 20;

  const lostTokens = new Set(
    `${lost.item_name} ${lost.description}`.toLowerCase().split(/\W+/).filter((w) => w.length > 2)
  );
  const foundTokens = new Set(
    `${found.item_name} ${found.description}`.toLowerCase().split(/\W+/).filter((w) => w.length > 2)
  );
  let overlap = 0;
  lostTokens.forEach((t) => {
    if (foundTokens.has(t)) overlap++;
  });
  const unionSize = new Set([...lostTokens, ...foundTokens]).size || 1;
  const descScore = Math.min(100, Math.round((overlap / unionSize) * 200));

  const score = Math.round(
    catScore * 0.3 + locScore * 0.2 + colorScore * 0.15 + dateScore * 0.15 + descScore * 0.2
  );

  const reasons: string[] = [];
  const catName = categories.find((c) => c.id === lost.category_id)?.name;
  const locName = locations.find((l) => l.id === lost.location_id)?.name;
  if (catScore === 100 && catName) reasons.push(`Matching category (${catName})`);
  if (locScore === 100 && locName) reasons.push(`Same campus location (${locName})`);
  if (colorScore >= 60) reasons.push(`Matching color (${lost.color})`);
  if (dateScore >= 85) reasons.push('Reported within close timeframe');

  return {
    score,
    breakdown: {
      category: catScore,
      location: locScore,
      color: colorScore,
      date: dateScore,
      description: descScore,
    },
    reason: reasons.join(' • ') || 'Keyword & attribute similarity',
  };
}

function enrichLost(db: DbState, item: LostItem): LostItem {
  const user = db.users.find((u) => u.id === item.reporter_id);
  const cat = db.categories.find((c) => c.id === item.category_id);
  const loc = db.locations.find((l) => l.id === item.location_id);
  const matchCount = db.matches.filter((m) => m.lost_item_id === item.id && m.status !== 'Dismissed').length;
  return {
    ...item,
    reporter_name: user?.full_name,
    reporter_email: user?.email,
    reporter_student_id: user?.student_staff_id,
    category_name: cat?.name,
    location_name: loc?.name,
    match_count: matchCount,
  };
}

function enrichFound(db: DbState, item: FoundItem): FoundItem {
  const user = db.users.find((u) => u.id === item.reporter_id);
  const cat = db.categories.find((c) => c.id === item.category_id);
  const loc = db.locations.find((l) => l.id === item.location_id);
  const claimCount = db.claims.filter((c) => c.found_item_id === item.id).length;
  return {
    ...item,
    reporter_name: user?.full_name,
    reporter_email: user?.email,
    category_name: cat?.name,
    location_name: loc?.name,
    claim_count: claimCount,
  };
}

function enrichClaim(db: DbState, claim: Claim): Claim {
  const claimant = db.users.find((u) => u.id === claim.claimant_id);
  const found = db.foundItems.find((f) => f.id === claim.found_item_id);
  const reviewer = claim.reviewed_by ? db.users.find((u) => u.id === claim.reviewed_by) : undefined;
  const loc = found ? db.locations.find((l) => l.id === found.location_id) : undefined;
  const cat = found ? db.categories.find((c) => c.id === found.category_id) : undefined;
  return {
    ...claim,
    claimant_name: claimant?.full_name,
    claimant_student_id: claimant?.student_staff_id,
    claimant_email: claimant?.email,
    claimant_phone: claimant?.phone ?? undefined,
    claimant_department: claimant?.department ?? undefined,
    found_name: found?.item_name,
    found_reference: found?.item_reference,
    found_color: found?.color,
    found_image: found?.image_url ?? undefined,
    found_desc: found?.description,
    current_storage_location: found?.current_storage_location,
    location_name: loc?.name,
    category_name: cat?.name,
    reviewed_by_name: reviewer?.full_name ?? null,
  };
}

function enrichHandover(db: DbState, h: Handover): Handover {
  const claim = db.claims.find((c) => c.id === h.claim_id);
  const found = db.foundItems.find((f) => f.id === h.found_item_id);
  const recipient = db.users.find((u) => u.id === h.recipient_id);
  const officer = db.users.find((u) => u.id === h.officer_id);
  const loc = found ? db.locations.find((l) => l.id === found.location_id) : undefined;
  const cat = found ? db.categories.find((c) => c.id === found.category_id) : undefined;
  return {
    ...h,
    claim_reference: claim?.claim_reference,
    item_name: found?.item_name,
    found_name: found?.item_name,
    found_reference: found?.item_reference,
    found_color: found?.color,
    found_image: found?.image_url ?? undefined,
    location_name: loc?.name,
    category_name: cat?.name,
    recipient_name: recipient?.full_name,
    recipient_student_id: recipient?.student_staff_id,
    recipient_email: recipient?.email,
    officer_name: officer?.full_name,
    officer_staff_id: officer?.student_staff_id,
  };
}

export const localDb = {
  // AUTH
  async register(payload: any): Promise<{ user: User; token: string; message: string }> {
    const db = loadDb();
    const email = String(payload.email || '').trim().toLowerCase();
    const studentId = String(payload.student_staff_id || '').trim();
    if (!email || !payload.password || !payload.full_name) {
      throw new Error('Full name, email, and password are required.');
    }
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error('An account with this email already exists.');
    }
    const newUser: StoredUser = {
      id: uid('usr'),
      full_name: String(payload.full_name).trim(),
      student_staff_id: studentId || `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      email,
      phone: payload.phone || null,
      password: String(payload.password),
      role: 'student',
      account_status: 'active',
      department: payload.department || 'General Studies',
      avatar_url: null,
      created_at: nowIso(),
    };
    db.users.push(newUser);
    addAudit(db, newUser, 'USER_REGISTER', 'user', newUser.id, `Registered new student account: ${newUser.email}`);
    saveDb(db);
    return {
      user: stripPassword(newUser),
      token: `${TOKEN_PREFIX}${newUser.id}`,
      message: 'Account created successfully!',
    };
  },

  async login(payload: any): Promise<{ user: User; token: string; message: string }> {
    const db = loadDb();
    const identifier = String(payload.email || payload.identifier || '').trim().toLowerCase();
    const password = String(payload.password || '');
    const user = db.users.find(
      (u) => u.email.toLowerCase() === identifier || u.student_staff_id.toLowerCase() === identifier
    );
    if (!user || user.password !== password) {
      throw new Error('Invalid email/ID or password.');
    }
    if (user.account_status !== 'active') {
      throw new Error(`Account is ${user.account_status}. Please contact an administrator.`);
    }
    return {
      user: stripPassword(user),
      token: `${TOKEN_PREFIX}${user.id}`,
      message: `Welcome back, ${user.full_name}!`,
    };
  },

  async getCurrentUser(): Promise<{ user: User }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    return { user: stripPassword(user) };
  },

  async resetPassword(payload: any): Promise<{ message: string }> {
    const db = loadDb();
    const identifier = String(payload.email || payload.identifier || '').trim().toLowerCase();
    const user = db.users.find(
      (u) => u.email.toLowerCase() === identifier || u.student_staff_id.toLowerCase() === identifier
    );
    if (!user) {
      throw new Error('No account found matching that email or campus ID.');
    }
    if (payload.new_password) {
      user.password = String(payload.new_password);
      saveDb(db);
    }
    return { message: 'Password reset completed successfully.' };
  },

  async demoSwitch(payload: { role?: string; email?: string }): Promise<{ user: User; token: string; message: string }> {
    const db = loadDb();
    const user = payload.email
      ? db.users.find((u) => u.email.toLowerCase() === payload.email!.toLowerCase())
      : db.users.find((u) => u.role === payload.role);
    if (!user) {
      throw new Error('Demo user not found.');
    }
    return {
      user: stripPassword(user),
      token: `${TOKEN_PREFIX}${user.id}`,
      message: `Switched to ${user.full_name} (${user.role})`,
    };
  },

  async getDemoUsers(): Promise<{ users: User[] }> {
    const db = loadDb();
    return { users: db.users.map(stripPassword) };
  },

  // METADATA
  async getMeta(): Promise<{ categories: Category[]; locations: CampusLocation[] }> {
    const db = loadDb();
    return {
      categories: db.categories.filter((c) => c.status === 'active'),
      locations: db.locations.filter((l) => l.status === 'active'),
    };
  },

  // IMAGE UPLOAD (Data URL in browser)
  async uploadImage(file: File): Promise<{ url: string }> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ url: String(reader.result || '') });
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
  },

  // LOST ITEMS
  async reportLostItem(payload: any): Promise<{ item: LostItem; message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const refNum = String(db.lostItems.length + 1).padStart(4, '0');
    const newItem: LostItem = {
      id: uid('lost'),
      item_reference: `LOST-2026-${refNum}`,
      reporter_id: user.id,
      category_id: payload.category_id,
      item_name: payload.item_name,
      description: payload.description || '',
      color: payload.color || 'Unknown',
      date_lost: payload.date_lost || nowIso().slice(0, 10),
      approximate_time: payload.approximate_time || null,
      location_id: payload.location_id,
      additional_info: payload.additional_info || null,
      contact_phone: payload.contact_phone || user.phone || null,
      image_url: payload.image_url || null,
      status: 'Lost',
      created_at: nowIso(),
      updated_at: nowIso(),
    };

    let matched = 0;
    for (const f of db.foundItems) {
      if (f.status === 'Returned' || f.status === 'Closed' || f.status === 'Archived') continue;
      const { score, breakdown, reason } = computeMatchScore(newItem, f, db.categories, db.locations);
      if (score >= 50) {
        matched++;
        db.matches.unshift({
          id: uid('match'),
          lost_item_id: newItem.id,
          found_item_id: f.id,
          match_score: score,
          match_breakdown: JSON.stringify(breakdown),
          match_reason: reason,
          status: 'Suggested',
          created_at: nowIso(),
        });
        db.notifications.unshift({
          id: uid('notif'),
          user_id: user.id,
          title: `Possible Match Found (${score}%)`,
          message: `A found "${f.item_name}" matches your lost report #${newItem.item_reference}.`,
          notification_type: 'match',
          link: `/items/found/${f.id}`,
          is_read: 0,
          created_at: nowIso(),
        });
      }
    }
    if (matched > 0) {
      newItem.status = 'Possible Match';
    }

    db.lostItems.unshift(newItem);
    addAudit(db, user, 'REPORT_LOST', 'lost_item', newItem.id, `Reported lost item #${newItem.item_reference}: ${newItem.item_name}`);
    saveDb(db);
    return {
      item: enrichLost(db, newItem),
      message: matched > 0 ? `Lost item reported with ${matched} possible match(es) found!` : 'Lost item reported successfully.',
    };
  },

  async getLostItems(params?: Record<string, string>): Promise<{ items: LostItem[] }> {
    const db = loadDb();
    let items = db.lostItems.map((i) => enrichLost(db, i));
    if (params) {
      const search = (params.search || '').trim().toLowerCase();
      if (search) {
        items = items.filter(
          (i) =>
            i.item_name.toLowerCase().includes(search) ||
            i.description.toLowerCase().includes(search) ||
            i.item_reference.toLowerCase().includes(search)
        );
      }
      if (params.category_id && params.category_id !== 'all') {
        items = items.filter((i) => i.category_id === params.category_id);
      }
      if (params.location_id && params.location_id !== 'all') {
        items = items.filter((i) => i.location_id === params.location_id);
      }
      if (params.status && params.status !== 'all') {
        items = items.filter((i) => i.status === params.status);
      }
      if (params.color && params.color !== 'all') {
        items = items.filter((i) => i.color.toLowerCase() === params.color.toLowerCase());
      }
    }
    return { items };
  },

  async getLostItemDetails(id: string): Promise<{ item: LostItem; matches: ItemMatch[] }> {
    const db = loadDb();
    const raw = db.lostItems.find((i) => i.id === id);
    if (!raw) throw new Error('Lost item not found.');
    const matches = db.matches
      .filter((m) => m.lost_item_id === id)
      .map((m) => {
        const f = db.foundItems.find((fi) => fi.id === m.found_item_id);
        const loc = f ? db.locations.find((l) => l.id === f.location_id) : undefined;
        const cat = f ? db.categories.find((c) => c.id === f.category_id) : undefined;
        return {
          ...m,
          found_name: f?.item_name,
          found_reference: f?.item_reference,
          found_color: f?.color,
          found_image: f?.image_url ?? undefined,
          found_location_name: loc?.name,
          found_category_name: cat?.name,
          current_storage_location: f?.current_storage_location,
          date_found: f?.date_found,
        };
      });
    return { item: enrichLost(db, raw), matches };
  },

  async getMyLostItems(): Promise<{ items: LostItem[] }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    return {
      items: db.lostItems.filter((i) => i.reporter_id === user.id).map((i) => enrichLost(db, i)),
    };
  },

  async updateLostItemStatus(id: string, status: string): Promise<{ message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const item = db.lostItems.find((i) => i.id === id);
    if (!item) throw new Error('Lost item not found.');
    item.status = status as ItemStatus;
    item.updated_at = nowIso();
    addAudit(db, user, 'UPDATE_LOST_STATUS', 'lost_item', item.id, `Updated #${item.item_reference} status to ${status}`);
    saveDb(db);
    return { message: 'Lost item status updated.' };
  },

  // FOUND ITEMS
  async reportFoundItem(payload: any): Promise<{ item: FoundItem; message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const refNum = String(db.foundItems.length + 1).padStart(4, '0');
    const newItem: FoundItem = {
      id: uid('found'),
      item_reference: `FOUND-2026-${refNum}`,
      reporter_id: user.id,
      category_id: payload.category_id,
      item_name: payload.item_name,
      description: payload.description || '',
      color: payload.color || 'Unknown',
      date_found: payload.date_found || nowIso().slice(0, 10),
      approximate_time: payload.approximate_time || null,
      location_id: payload.location_id,
      current_storage_location: payload.current_storage_location || 'Central Security Office',
      is_handed_to_security: payload.is_handed_to_security ? 1 : 0,
      additional_notes: payload.additional_notes || null,
      is_valuable: payload.is_valuable ? 1 : 0,
      image_url: payload.image_url || null,
      status: 'Found',
      created_at: nowIso(),
      updated_at: nowIso(),
    };

    for (const l of db.lostItems) {
      if (l.status === 'Returned' || l.status === 'Closed' || l.status === 'Archived') continue;
      const { score, breakdown, reason } = computeMatchScore(l, newItem, db.categories, db.locations);
      if (score >= 50) {
        db.matches.unshift({
          id: uid('match'),
          lost_item_id: l.id,
          found_item_id: newItem.id,
          match_score: score,
          match_breakdown: JSON.stringify(breakdown),
          match_reason: reason,
          status: 'Suggested',
          created_at: nowIso(),
        });
        if (l.status === 'Lost') l.status = 'Possible Match';
        db.notifications.unshift({
          id: uid('notif'),
          user_id: l.reporter_id,
          title: `Possible Match Found (${score}%)`,
          message: `A found "${newItem.item_name}" matches your lost report #${l.item_reference}.`,
          notification_type: 'match',
          link: `/items/found/${newItem.id}`,
          is_read: 0,
          created_at: nowIso(),
        });
      }
    }

    db.foundItems.unshift(newItem);
    addAudit(db, user, 'REPORT_FOUND', 'found_item', newItem.id, `Reported found item #${newItem.item_reference}: ${newItem.item_name}`);
    saveDb(db);
    return { item: enrichFound(db, newItem), message: 'Found item reported successfully.' };
  },

  async getFoundItems(params?: Record<string, string>): Promise<{ items: FoundItem[] }> {
    const db = loadDb();
    let items = db.foundItems.map((i) => enrichFound(db, i));
    if (params) {
      const search = (params.search || '').trim().toLowerCase();
      if (search) {
        items = items.filter(
          (i) =>
            i.item_name.toLowerCase().includes(search) ||
            i.description.toLowerCase().includes(search) ||
            i.item_reference.toLowerCase().includes(search)
        );
      }
      if (params.category_id && params.category_id !== 'all') {
        items = items.filter((i) => i.category_id === params.category_id);
      }
      if (params.location_id && params.location_id !== 'all') {
        items = items.filter((i) => i.location_id === params.location_id);
      }
      if (params.status && params.status !== 'all') {
        items = items.filter((i) => i.status === params.status);
      }
      if (params.color && params.color !== 'all') {
        items = items.filter((i) => i.color.toLowerCase() === params.color.toLowerCase());
      }
    }
    return { items };
  },

  async getFoundItemDetails(id: string): Promise<{ item: FoundItem }> {
    const db = loadDb();
    const raw = db.foundItems.find((i) => i.id === id);
    if (!raw) throw new Error('Found item not found.');
    return { item: enrichFound(db, raw) };
  },

  async getMyFoundItems(): Promise<{ items: FoundItem[] }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    return {
      items: db.foundItems.filter((i) => i.reporter_id === user.id).map((i) => enrichFound(db, i)),
    };
  },

  async updateFoundItemStatus(id: string, payload: any): Promise<{ message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const item = db.foundItems.find((i) => i.id === id);
    if (!item) throw new Error('Found item not found.');
    if (payload.status) item.status = payload.status as ItemStatus;
    if (payload.current_storage_location) item.current_storage_location = payload.current_storage_location;
    if (payload.is_handed_to_security !== undefined) item.is_handed_to_security = payload.is_handed_to_security ? 1 : 0;
    item.updated_at = nowIso();
    addAudit(db, user, 'UPDATE_FOUND_STATUS', 'found_item', item.id, `Updated #${item.item_reference} status to ${item.status}`);
    saveDb(db);
    return { message: 'Found item status updated.' };
  },

  // CLAIMS
  async submitClaim(payload: any): Promise<{ claim: Claim; message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const refNum = String(453 + db.claims.length).padStart(5, '0');
    const claim: Claim = {
      id: uid('claim'),
      claim_reference: `CLAIM-2026-${refNum}`,
      found_item_id: payload.found_item_id,
      lost_item_id: payload.lost_item_id || null,
      claimant_id: user.id,
      ownership_evidence: payload.ownership_evidence || '',
      identifying_marks: payload.identifying_marks || null,
      purchase_info: payload.purchase_info || null,
      status: 'Pending',
      rejection_reason: null,
      admin_notes: null,
      reviewed_by: null,
      reviewed_at: null,
      created_at: nowIso(),
      updated_at: nowIso(),
    };
    db.claims.unshift(claim);

    const found = db.foundItems.find((f) => f.id === payload.found_item_id);
    if (found && found.status === 'Found') {
      found.status = 'Under Verification';
      found.updated_at = nowIso();
    }
    addAudit(db, user, 'SUBMIT_CLAIM', 'claim', claim.id, `Submitted claim #${claim.claim_reference}`);
    saveDb(db);
    return { claim: enrichClaim(db, claim), message: `Claim #${claim.claim_reference} submitted for verification.` };
  },

  async getMyClaims(): Promise<{ claims: Claim[] }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    return {
      claims: db.claims.filter((c) => c.claimant_id === user.id).map((c) => enrichClaim(db, c)),
    };
  },

  async getAllClaims(params?: Record<string, string>): Promise<{ claims: Claim[] }> {
    const db = loadDb();
    let claims = db.claims.map((c) => enrichClaim(db, c));
    if (params) {
      if (params.status && params.status !== 'all') {
        claims = claims.filter((c) => c.status === params.status);
      }
      const search = (params.search || '').trim().toLowerCase();
      if (search) {
        claims = claims.filter(
          (c) =>
            c.claim_reference.toLowerCase().includes(search) ||
            (c.claimant_name || '').toLowerCase().includes(search) ||
            (c.found_name || '').toLowerCase().includes(search)
        );
      }
    }
    return { claims };
  },

  async getClaimDetails(id: string): Promise<{ claim: Claim }> {
    const db = loadDb();
    const claim = db.claims.find((c) => c.id === id);
    if (!claim) throw new Error('Claim not found.');
    return { claim: enrichClaim(db, claim) };
  },

  async reviewClaim(id: string, payload: { status: string; rejection_reason?: string; admin_notes?: string }): Promise<{ message: string }> {
    const db = loadDb();
    const reviewer = requireAuthUser(db);
    const claim = db.claims.find((c) => c.id === id);
    if (!claim) throw new Error('Claim not found.');

    claim.status = payload.status as ClaimStatus;
    claim.rejection_reason = payload.rejection_reason ?? claim.rejection_reason ?? null;
    claim.admin_notes = payload.admin_notes ?? claim.admin_notes ?? null;
    claim.reviewed_by = reviewer.id;
    claim.reviewed_at = nowIso();
    claim.updated_at = nowIso();

    const found = db.foundItems.find((f) => f.id === claim.found_item_id);
    const lost = claim.lost_item_id ? db.lostItems.find((l) => l.id === claim.lost_item_id) : undefined;

    if (payload.status === 'Approved') {
      if (found) found.status = 'Claim Approved';
      if (lost) lost.status = 'Claim Approved';
      db.notifications.unshift({
        id: uid('notif'),
        user_id: claim.claimant_id,
        title: 'Claim Approved — Ready for Collection',
        message: `Your claim #${claim.claim_reference} has been approved! Visit the security desk with your collection pass.`,
        notification_type: 'claim_status',
        link: '/dashboard/claims',
        is_read: 0,
        created_at: nowIso(),
      });
    } else if (payload.status === 'Rejected') {
      db.notifications.unshift({
        id: uid('notif'),
        user_id: claim.claimant_id,
        title: 'Claim Update',
        message: `Your claim #${claim.claim_reference} was not approved.${payload.rejection_reason ? ` Reason: ${payload.rejection_reason}` : ''}`,
        notification_type: 'claim_status',
        link: '/dashboard/claims',
        is_read: 0,
        created_at: nowIso(),
      });
    }

    addAudit(db, reviewer, `CLAIM_${payload.status.toUpperCase().replace(/\s+/g, '_')}`, 'claim', claim.id, `${payload.status} claim #${claim.claim_reference}`);
    saveDb(db);
    return { message: `Claim ${payload.status.toLowerCase()} successfully.` };
  },

  // HANDOVERS
  async lookupHandover(reference: string): Promise<{ claim: Claim; handover: Handover | null }> {
    const db = loadDb();
    const clean = reference.trim().replace(/^#/, '').toLowerCase();
    const claim = db.claims.find((c) => {
      const claimant = db.users.find((u) => u.id === c.claimant_id);
      return (
        c.claim_reference.toLowerCase() === clean ||
        (claimant?.student_staff_id.toLowerCase() === clean && c.status === 'Approved')
      );
    });
    if (!claim) {
      throw new Error('No approved claim found for that reference or student ID.');
    }
    const existing = db.handovers.find((h) => h.claim_id === claim.id);
    return {
      claim: enrichClaim(db, claim),
      handover: existing ? enrichHandover(db, existing) : null,
    };
  },

  async completeHandover(payload: { claim_id: string; id_verified: boolean; notes?: string; signature_name?: string }): Promise<{ message: string; handover: Handover }> {
    const db = loadDb();
    const officer = requireAuthUser(db);
    const claim = db.claims.find((c) => c.id === payload.claim_id);
    if (!claim) throw new Error('Claim not found.');

    const refNum = String(db.handovers.length + 1).padStart(4, '0');
    const now = new Date();
    const handover: Handover = {
      id: uid('hand'),
      handover_reference: `HAND-2026-${refNum}`,
      claim_id: claim.id,
      found_item_id: claim.found_item_id,
      recipient_id: claim.claimant_id,
      officer_id: officer.id,
      handover_date: now.toISOString().slice(0, 10),
      handover_time: now.toTimeString().slice(0, 5),
      id_verified: payload.id_verified ? 1 : 0,
      status: 'Completed',
      notes: payload.notes || null,
      signature_name: payload.signature_name || null,
      created_at: nowIso(),
    };
    db.handovers.unshift(handover);

    const found = db.foundItems.find((f) => f.id === claim.found_item_id);
    if (found) found.status = 'Returned';
    if (claim.lost_item_id) {
      const lost = db.lostItems.find((l) => l.id === claim.lost_item_id);
      if (lost) lost.status = 'Returned';
    }

    db.notifications.unshift({
      id: uid('notif'),
      user_id: claim.claimant_id,
      title: 'Item Successfully Recovered!',
      message: `Your item has been officially handed over (Handover Ref: #${handover.handover_reference}).`,
      notification_type: 'handover',
      link: '/dashboard/claims',
      is_read: 0,
      created_at: nowIso(),
    });

    addAudit(db, officer, 'ITEM_HANDOVER', 'handover', handover.id, `Completed handover #${handover.handover_reference} for claim #${claim.claim_reference}`);
    saveDb(db);
    return { message: 'Handover completed and logged.', handover: enrichHandover(db, handover) };
  },

  async getHandoverHistory(params?: Record<string, string>): Promise<{ handovers: Handover[] }> {
    const db = loadDb();
    let list = db.handovers.map((h) => enrichHandover(db, h));
    const search = (params?.search || '').trim().toLowerCase();
    if (search) {
      list = list.filter(
        (h) =>
          h.handover_reference.toLowerCase().includes(search) ||
          (h.recipient_name || '').toLowerCase().includes(search) ||
          (h.found_name || '').toLowerCase().includes(search)
      );
    }
    return { handovers: list };
  },

  // NOTIFICATIONS
  async getNotifications(): Promise<{ notifications: NotificationItem[]; unread_count: number }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    const notifications = db.notifications.filter((n) => n.user_id === user.id);
    return {
      notifications,
      unread_count: notifications.filter((n) => !n.is_read).length,
    };
  },

  async getUnreadNotificationCount(): Promise<{ count: number }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    return {
      count: db.notifications.filter((n) => n.user_id === user.id && !n.is_read).length,
    };
  },

  async markNotificationRead(id: string): Promise<{ message: string }> {
    const db = loadDb();
    const n = db.notifications.find((item) => item.id === id);
    if (n) n.is_read = 1;
    saveDb(db);
    return { message: 'Notification marked as read.' };
  },

  async markAllNotificationsRead(): Promise<{ message: string }> {
    const db = loadDb();
    const user = requireAuthUser(db);
    db.notifications.forEach((n) => {
      if (n.user_id === user.id) n.is_read = 1;
    });
    saveDb(db);
    return { message: 'All notifications marked as read.' };
  },

  async deleteNotification(id: string): Promise<{ message: string }> {
    const db = loadDb();
    db.notifications = db.notifications.filter((n) => n.id !== id);
    saveDb(db);
    return { message: 'Notification deleted.' };
  },

  // STATS
  async getPublicStats(): Promise<PublicStats> {
    const db = loadDb();
    const totalLost = db.lostItems.length;
    const totalFound = db.foundItems.length;
    const totalReturned = db.foundItems.filter((f) => f.status === 'Returned').length;
    const activeUsers = db.users.filter((u) => u.account_status === 'active').length;
    const recoveryRate = totalFound > 0 ? Math.round((totalReturned / totalFound) * 100) : 0;
    return {
      total_lost: totalLost,
      total_found: totalFound,
      total_returned: totalReturned,
      active_users: activeUsers,
      recovery_rate: recoveryRate,
      recent_found: db.foundItems.slice(0, 6).map((f) => enrichFound(db, f)),
    };
  },

  async getStudentSummary(userId: string): Promise<StudentDashboardSummary> {
    const db = loadDb();
    const myLost = db.lostItems.filter((i) => i.reporter_id === userId);
    const myFound = db.foundItems.filter((i) => i.reporter_id === userId);
    const myClaims = db.claims.filter((c) => c.claimant_id === userId);
    const myLostIds = new Set(myLost.map((i) => i.id));
    const possibleMatches = db.matches.filter((m) => myLostIds.has(m.lost_item_id) && m.status === 'Suggested').length;

    const recent_activity = [
      ...myLost.map((l) => ({
        type: 'lost' as const,
        ref: l.item_reference,
        title: l.item_name,
        status: l.status,
        created_at: l.created_at,
        id: l.id,
      })),
      ...myFound.map((f) => ({
        type: 'found' as const,
        ref: f.item_reference,
        title: f.item_name,
        status: f.status,
        created_at: f.created_at,
        id: f.id,
      })),
      ...myClaims.map((c) => {
        const enriched = enrichClaim(db, c);
        return {
          type: 'claim' as const,
          ref: c.claim_reference,
          title: enriched.found_name || 'Claim',
          status: c.status,
          created_at: c.created_at,
          id: c.id,
        };
      }),
    ]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 6);

    return {
      my_lost: myLost.length,
      my_found: myFound.length,
      pending_claims: myClaims.filter((c) => c.status === 'Pending' || c.status === 'Under Review').length,
      recovered: myLost.filter((l) => l.status === 'Returned').length,
      possible_matches: possibleMatches,
      recent_activity,
    };
  },

  async getAdminAnalytics(): Promise<AdminAnalytics> {
    const db = loadDb();
    return {
      kpis: {
        total_users: db.users.length,
        total_lost: db.lostItems.length,
        total_found: db.foundItems.length,
        pending_claims: db.claims.filter((c) => c.status === 'Pending' || c.status === 'Under Review').length,
        approved_claims: db.claims.filter((c) => c.status === 'Approved').length,
        rejected_claims: db.claims.filter((c) => c.status === 'Rejected').length,
        returned_items: db.foundItems.filter((f) => f.status === 'Returned').length,
        unclaimed_items: db.foundItems.filter((f) => f.status === 'Found' || f.status === 'Unclaimed').length,
      },
      category_stats: db.categories.map((c) => ({
        name: c.name,
        lost_count: db.lostItems.filter((l) => l.category_id === c.id).length,
        found_count: db.foundItems.filter((f) => f.category_id === c.id).length,
      })),
      location_stats: db.locations.map((l) => ({
        name: l.name,
        lost_count: db.lostItems.filter((li) => li.location_id === l.id).length,
        found_count: db.foundItems.filter((fi) => fi.location_id === l.id).length,
      })),
      pending_claims: db.claims
        .filter((c) => c.status === 'Pending' || c.status === 'Under Review')
        .map((c) => enrichClaim(db, c)),
      recent_handovers: db.handovers.slice(0, 5).map((h) => enrichHandover(db, h)),
      recent_audit: db.auditLogs.slice(0, 10),
    };
  },

  // ADMIN OPERATIONS
  async getAdminCategories(): Promise<{ categories: Category[] }> {
    const db = loadDb();
    return {
      categories: db.categories.map((c) => ({
        ...c,
        lost_count: db.lostItems.filter((l) => l.category_id === c.id).length,
        found_count: db.foundItems.filter((f) => f.category_id === c.id).length,
      })),
    };
  },

  async createCategory(payload: any): Promise<{ message: string; id: string }> {
    const db = loadDb();
    const id = uid('cat');
    db.categories.push({
      id,
      name: payload.name,
      description: payload.description || '',
      icon: payload.icon || 'Tag',
      status: payload.status || 'active',
      created_at: nowIso(),
    });
    saveDb(db);
    return { message: 'Category created.', id };
  },

  async updateCategory(id: string, payload: any): Promise<{ message: string }> {
    const db = loadDb();
    const cat = db.categories.find((c) => c.id === id);
    if (!cat) throw new Error('Category not found.');
    Object.assign(cat, payload);
    saveDb(db);
    return { message: 'Category updated.' };
  },

  async getAdminLocations(): Promise<{ locations: CampusLocation[] }> {
    const db = loadDb();
    return {
      locations: db.locations.map((l) => ({
        ...l,
        lost_count: db.lostItems.filter((li) => li.location_id === l.id).length,
        found_count: db.foundItems.filter((fi) => fi.location_id === l.id).length,
      })),
    };
  },

  async createLocation(payload: any): Promise<{ message: string; id: string }> {
    const db = loadDb();
    const id = uid('loc');
    db.locations.push({
      id,
      name: payload.name,
      description: payload.description || '',
      zone: payload.zone || 'Campus',
      status: payload.status || 'active',
      created_at: nowIso(),
    });
    saveDb(db);
    return { message: 'Location created.', id };
  },

  async updateLocation(id: string, payload: any): Promise<{ message: string }> {
    const db = loadDb();
    const loc = db.locations.find((l) => l.id === id);
    if (!loc) throw new Error('Location not found.');
    Object.assign(loc, payload);
    saveDb(db);
    return { message: 'Location updated.' };
  },

  async getAdminUsers(params?: Record<string, string>): Promise<{ users: User[] }> {
    const db = loadDb();
    let users = db.users.map(stripPassword);
    if (params?.role && params.role !== 'all') {
      users = users.filter((u) => u.role === params.role);
    }
    const search = (params?.search || '').trim().toLowerCase();
    if (search) {
      users = users.filter(
        (u) =>
          u.full_name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          u.student_staff_id.toLowerCase().includes(search)
      );
    }
    return { users };
  },

  async createAdminUser(payload: any): Promise<{ message: string; user: User }> {
    const db = loadDb();
    const admin = requireAuthUser(db);
    const email = String(payload.email || '').trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error('A user with this email already exists.');
    }
    const newUser: StoredUser = {
      id: uid('usr'),
      full_name: payload.full_name,
      student_staff_id: payload.student_staff_id || `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      email,
      phone: payload.phone || null,
      password: payload.password || 'campus123',
      role: payload.role || 'student',
      account_status: 'active',
      department: payload.department || null,
      avatar_url: null,
      created_at: nowIso(),
    };
    db.users.push(newUser);
    addAudit(db, admin, 'ADMIN_CREATE_USER', 'user', newUser.id, `Created user ${newUser.email} (${newUser.role})`);
    saveDb(db);
    return { message: 'User created.', user: stripPassword(newUser) };
  },

  async deleteAdminUser(id: string): Promise<{ message: string }> {
    const db = loadDb();
    const admin = requireAuthUser(db);
    db.users = db.users.filter((u) => u.id !== id);
    addAudit(db, admin, 'ADMIN_DELETE_USER', 'user', id, `Deleted user ${id}`);
    saveDb(db);
    return { message: 'User deleted.' };
  },

  async updateAdminUserStatus(id: string, payload: any): Promise<{ message: string }> {
    const db = loadDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) throw new Error('User not found.');
    if (payload.account_status) user.account_status = payload.account_status;
    if (payload.role) user.role = payload.role;
    saveDb(db);
    return { message: 'User updated.' };
  },

  async adminResetUserPassword(id: string, payload: { new_password: string }): Promise<{ message: string }> {
    const db = loadDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) throw new Error('User not found.');
    user.password = payload.new_password;
    saveDb(db);
    return { message: 'Password updated.' };
  },

  async getAdminAuditLogs(params?: Record<string, string>): Promise<{ logs: AuditLog[] }> {
    const db = loadDb();
    let logs = [...db.auditLogs];
    const search = (params?.search || '').trim().toLowerCase();
    if (search) {
      logs = logs.filter(
        (l) =>
          l.action.toLowerCase().includes(search) ||
          l.description.toLowerCase().includes(search) ||
          (l.user_name || '').toLowerCase().includes(search)
      );
    }
    return { logs };
  },

  async exportReport(type: string): Promise<{ type: string; count: number; data: any[] }> {
    const db = loadDb();
    let data: any[] = [];
    if (type === 'lost') data = db.lostItems.map((i) => enrichLost(db, i));
    else if (type === 'found') data = db.foundItems.map((i) => enrichFound(db, i));
    else if (type === 'claims') data = db.claims.map((c) => enrichClaim(db, c));
    else if (type === 'handovers') data = db.handovers.map((h) => enrichHandover(db, h));
    else if (type === 'audit') data = db.auditLogs;
    return { type, count: data.length, data };
  },

  async resetDemoSeed(): Promise<{ message: string }> {
    const fresh = createInitialState();
    saveDb(fresh);
    return { message: 'Demo database reset to initial state.' };
  },
};
