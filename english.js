// Design er bangla lekha -> english. Notun design e notun lekha dile ekhaneo dite hobe (test dhore dey).
const EN = {
  // Mash ar din
  'জানুয়ারি': 'January', 'ফেব্রুয়ারি': 'February', 'মার্চ': 'March', 'এপ্রিল': 'April', 'মে': 'May', 'জুন': 'June', 'জুলাই': 'July', 'আগস্ট': 'August', 'সেপ্টেম্বর': 'September', 'অক্টোবর': 'October', 'নভেম্বর': 'November', 'ডিসেম্বর': 'December',
  'রবি': 'Sun', 'সোম': 'Mon', 'মঙ্গল': 'Tue', 'বুধ': 'Wed', 'বৃহঃ': 'Thu', 'শুক্র': 'Fri', 'শনি': 'Sat',
  'র': 'S', 'সো': 'M', 'ম': 'T', 'বু': 'W', 'বৃ': 'T', 'শু': 'F', 'শ': 'S',
  'রবিবার': 'Sunday', 'সোমবার': 'Monday', 'মঙ্গলবার': 'Tuesday', 'বুধবার': 'Wednesday', 'বৃহস্পতি': 'Thursday', 'শনিবার': 'Saturday', 'দিন': 'Day',
  '১ম': '1st', '২য়': '2nd', '৩য়': '3rd', '৪র্থ': '4th', '৫ম': '5th', '৬ষ্ঠ': '6th',
  // Design er bhitorer sthayi lekha
  'বিশেষ সংখ্যা': 'Special Edition', 'খোঁজা হচ্ছে': 'WANTED', 'পুরস্কার': 'Reward', 'জন্ম': 'Born', 'সময়': 'Time', 'ওজন': 'Weight', 'বাবা-মা': 'Proud parents',
  'ভ্রমণ টিকিট': 'TRAVEL TICKET', 'যাত্রী': 'Passenger', 'তারিখ': 'Date', 'শুভ বিবাহ': 'Wedding Ceremony', 'শুভ গায়ে হলুদ': 'Gaye Holud', 'শুভ জন্মদিন': 'Happy Birthday', 'ঈদ মোবারক': 'Eid Mubarak',
  'নাম': 'Name', 'শ্রেণি': 'Class', 'রোল': 'Roll', 'বিষয়': 'Subject', 'ধন্যবাদ': 'Thank You', 'সনদপত্র': 'Certificate', 'এই সনদ দেওয়া হলো': 'This certificate is presented to',
  // Namuna lekha
  'আমাদের গান': 'Our Song', 'রাকিব ও সুমাইয়া': 'Rakib & Sumaiya', '১৪:০২': '14:02', 'সুমাইয়া': 'Sumaiya', 'কক্সবাজার': "Cox's Bazar", 'জীবনের সেরা দিন': 'Best day of my life',
  'আমাদের গল্প': 'Our Story', 'একটি সত্যি ভালোবাসার কাহিনি': 'A true love story', 'শুভমুক্তি ১৪ ফেব্রুয়ারি': 'In cinemas 14 February', 'তারকা': 'STAR', 'আয়ান রহমান': 'Ayan Rahman', 'বছরের সেরা মুখ': 'Face of the year', 'সফলতার গোপন কথা': 'The secret of success',
  'দৈনিক ভালোবাসা': 'The Daily Love', 'অবশেষে এক হলেন রাকিব ও সুমাইয়া': 'Rakib and Sumaiya Are Finally Together',
  'দীর্ঘ অপেক্ষার পর দুই পরিবারের সম্মতিতে শুভ কাজ সম্পন্ন হলো। আত্মীয়-স্বজন ও বন্ধুরা সবাই মিলে দিনটি উদযাপন করেন।': 'After a long wait, the two families gave their blessing and the happy day arrived. Relatives and friends came together to celebrate.',
  'সবার মন চুরি করার জন্য': "For stealing everyone's heart", 'এক প্লেট বিরিয়ানি': 'One plate of biryani', 'স্বপ্ন দেখো,\nকারণ স্বপ্নই পথ দেখায়': 'Keep dreaming,\ndreams show the way',
  'সকাল ৮:৩০': '8:30 AM', '৩.২ কেজি': '3.2 kg', 'গাজীপুর': 'Gazipur', 'রাকিব হাসান': 'Rakib Hasan', 'সুমাইয়া আক্তার': 'Sumaiya Akter', 'কমিউনিটি সেন্টার, গাজীপুর': 'Community Center, Gazipur',
  'আমাদের নতুন জীবনের জন্য দোয়া করবেন': 'Please keep us in your prayers', 'সন্ধ্যা ৭টা': '7:00 PM', 'নিজ বাসভবন, গাজীপুর': 'At home, Gazipur',
  'আমাদের পরিবার': 'Our Family', 'প্রিয় মুখ': 'Favourite Face', 'শুভ নববর্ষ': 'Happy New Year', 'সবার জন্য শুভকামনা': 'Best wishes to everyone', 'রহমান স্টোর': 'Rahman Store', 'চাল, ডাল, তেল ও মুদি মালামাল': 'Rice, lentils, oil and groceries', '০১৭০০-০০০০০০, গাজীপুর': '01700-000000, Gazipur',
  'সুন্দর মুহূর্ত': 'Beautiful Moment', 'আয়ান': 'Ayan', 'প্রথম জন্মদিন': 'First Birthday', 'সুন্দর স্মৃতি': 'Sweet Memories', 'বন্ধুরা': 'Friends',
  'মোঃ আব্দুর রহমান': 'Md. Abdur Rahman', 'স্বত্বাধিকারী, রহমান স্টোর': 'Proprietor, Rahman Store', '০১৭০০-০০০০০০': '01700-000000', 'সদর রোড, গাজীপুর': 'Sadar Road, Gazipur', 'ফারহানা ইসলাম': 'Farhana Islam', 'শিক্ষক': 'Teacher',
  'অনেক অনেক ভালোবাসা ও শুভকামনা': 'With lots of love and best wishes', 'আপনি সপরিবারে আমন্ত্রিত': 'You and your family are cordially invited', 'শুক্রবার, দুপুর ১টা': 'Friday, 1:00 PM', 'আপনার ও পরিবারের জন্য শুভেচ্ছা': 'Warm wishes to you and your family', 'রহমান পরিবার': 'The Rahman Family',
  'তৃতীয়': 'Three', '১২': '12', 'গাজীপুর সরকারি প্রাথমিক বিদ্যালয়': 'Gazipur Govt. Primary School', 'আমার শপ': 'My Shop', 'আবার আসবেন': 'Please come again', 'খাঁটি সুন্দরবনের মধু': 'Pure Sundarban Honey', '৫০০ গ্রাম, ৬০০ টাকা': '500 g, 600 Taka', 'রহমান স্টোর, ০১৭০০-০০০০০০': 'Rahman Store, 01700-000000',
  'পড়তে থাকো': 'Keep Reading', 'আলোর পাঠশালা': 'Alor Pathshala', 'চিত্রাঙ্কন প্রতিযোগিতায় প্রথম স্থান অর্জনের জন্য': 'for winning first place in the art competition', 'প্রধান শিক্ষক': 'Head Teacher', 'আয়ানের রুটিন': "Ayan's Routine", 'বিশেষ ছাড়': 'SPECIAL OFFER', 'এই সপ্তাহে সব পণ্যে ১০% ছাড়': '10% off everything this week',
  // Design er nam
  'মিউজিক প্লেয়ার ছবি': 'Music Player Photo', 'বিশেষ দিনের ক্যালেন্ডার': 'Special Day Calendar', 'সোশ্যাল পোস্ট ফ্রেম': 'Social Post Frame', 'সিনেমার পোস্টার': 'Movie Poster', 'ম্যাগাজিনের কভার': 'Magazine Cover', 'খবরের কাগজ': 'Newspaper', 'মজার "খোঁজা হচ্ছে" পোস্টার': 'Funny Wanted Poster', 'ছবির উপর কথা': 'Quote on Photo', 'নবজাতকের পোস্টার': 'Newborn Poster', 'ভ্রমণ টিকিট গিফট (৩টা)': 'Travel Ticket Gift (3 pcs)',
  'ফুলের বিয়ের পোস্টার': 'Floral Wedding Poster', 'ছবিসহ বিয়ের পোস্টার': 'Wedding Photo Poster', 'গায়ে হলুদের পোস্টার': 'Gaye Holud Poster', 'দাওয়াত কার্ড (২টা)': 'Invitation Card (2 pcs)',
  'ছবির ক্যালেন্ডার': 'Photo Calendar', 'আড়াআড়ি ক্যালেন্ডার': 'Landscape Calendar', 'গোল ছবির ক্যালেন্ডার': 'Round Photo Calendar', 'দোকানের ক্যালেন্ডার': 'Shop Calendar', 'এক মাসের প্ল্যানার': 'Monthly Planner',
  'শুধু ছবি, যেকোনো মাপে': 'Photo Only, Any Size', 'ছবি, নিচে নামসহ': 'Photo with Name', 'রঙিন ফ্রেমে ছবি': 'Color Frame Photo', 'এক পাতায় দুই ছবি': 'Two Photos on One Page', 'পোলারয়েড ছবি (৯টা)': 'Polaroid Photos (9 pcs)', 'এক ছবি, চার রকম': 'One Photo, Four Looks', 'ছবির কোলাজ': 'Photo Collage', 'ফ্রেম করা ছবি': 'Framed Photo', 'ফটো স্ট্রিপ (৪টা)': 'Photo Strip (4 pcs)',
  'ভিজিটিং কার্ড (১০টা)': 'Visiting Card (10 pcs)', 'ছবিসহ ভিজিটিং কার্ড (১০টা)': 'Photo Visiting Card (10 pcs)', 'জন্মদিনের কার্ড': 'Birthday Card', 'ঈদ কার্ড (৪টা)': 'Eid Card (4 pcs)',
  'বইখাতার লেবেল (১০টা)': 'Book Label (10 pcs)', 'ধন্যবাদ স্টিকার (১২টা)': 'Thank You Sticker (12 pcs)', 'গোল ছবির স্টিকার (১২টা)': 'Round Photo Sticker (12 pcs)', 'প্যাকেটের লেবেল (১৮টা)': 'Packet Label (18 pcs)',
  'ছবির বুকমার্ক (৪টা)': 'Photo Bookmark (4 pcs)', 'সনদ / সার্টিফিকেট': 'Certificate', 'ক্লাস রুটিন': 'Class Routine', 'দোকানের নোটিশ': 'Shop Notice',
};
// Unicode e ek okkhor duibhabe lekha jay (য়, ড়), tai NFC kore melano
const map = new Map(Object.entries(EN).map(([k, v]) => [k.normalize('NFC'), v]));
export const tr = (s, lang) => (lang === 'en' && map.get(String(s).normalize('NFC'))) || s;
