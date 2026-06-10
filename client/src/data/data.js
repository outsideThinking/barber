export const brand = {
  name: 'Royal Cut',
  fullName: 'Royal Cut Barber',
  tagline: 'Premium Barber Experience',
  description: 'Modern haircuts, beard styling and grooming services.',
  offerCode: 'ROYAL20',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappHref: 'https://wa.me/919876543210',
  email: 'hello@royalcut.com',
  address: '27, Luxury Avenue, Mumbai, India',
  hours: 'Mon-Sun: 10AM - 8PM',
  instagram: '@royalcutbarber',
  mapUrl: 'https://maps.google.com/maps?q=mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed'
};

export const navItems = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Services', target: 'services' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'Team', target: 'team' },
  { label: 'Testimonials', target: 'testimonials' },
  { label: 'Blog', target: 'blog' },
  { label: 'Contact', target: 'contact' }
];

export const hero = {
  eyebrow: 'Luxury grooming for modern gentlemen',
  titleLead: 'Premium',
  titleRest: 'Barber Experience',
  subtitle: 'Modern Haircuts, Beard Styling and Grooming Services.',
  image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
};

export const about = {
  title: 'About Royal Cut',
  image: 'https://images.unsplash.com/photo-1503951914875-3c2e7e25f36f?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80',
  paragraphs: [
    'Established with a vision to redefine men’s grooming, Royal Cut Barber blends classic techniques with modern luxury. Every haircut, beard sculpt, and facial treatment is treated as craft.',
    'Our mission is to deliver excellence, confidence, and relaxation. Our vision is to be the benchmark for premium barbering.'
  ],
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Happy Customers' },
    { value: '15', label: 'Professional Barbers' },
    { value: '50+', label: 'Awards' }
  ]
};

export const services = [
  { icon: 'fa-cut', name: 'Classic Haircut', desc: 'Timeless scissor cut', price: '₹499', duration: '35 min' },
  { icon: 'fa-hand-sparkles', name: 'Fade Haircut', desc: 'Crisp skin fade', price: '₹599', duration: '45 min' },
  { icon: 'fa-user-check', name: 'Beard Trimming', desc: 'Shape and line up', price: '₹349', duration: '25 min' },
  { icon: 'fa-hot-tub-person', name: 'Hot Towel Shave', desc: 'Ultimate luxury shave', price: '₹699', duration: '40 min' },
  { icon: 'fa-palette', name: 'Hair Coloring', desc: 'Premium color finish', price: '₹1499', duration: '90 min' },
  { icon: 'fa-face-smile', name: 'Facial Treatment', desc: 'Deep cleansing care', price: '₹899', duration: '50 min' },
  { icon: 'fa-child-reaching', name: 'Kids Haircut', desc: 'Fun and fast styling', price: '₹399', duration: '25 min' },
  { icon: 'fa-spa', name: 'Hair Spa', desc: 'Nourishing therapy', price: '₹1299', duration: '60 min' },
  { icon: 'fa-gem', name: 'Premium Grooming', desc: 'Full luxury package', price: '₹1999', duration: '110 min' },
  { icon: 'fa-ring', name: 'Wedding Groom', desc: 'Complete groom package', price: '₹2999', duration: '150 min' }
];

export const pricingPlans = [
  { name: 'Basic', price: '₹499', features: ['Haircut', 'Beard Trim'], highlight: false },
  { name: 'Premium', price: '₹999', features: ['Haircut', 'Beard Styling', 'Facial'], highlight: true },
  { name: 'Luxury', price: '₹1999', features: ['Haircut', 'Beard Styling', 'Facial', 'Hair Spa'], highlight: false }
];

export const galleryCategories = [
  { label: 'All', value: 'all' },
  { label: 'Haircuts', value: 'haircut' },
  { label: 'Beards', value: 'beard' },
  { label: 'Transformations', value: 'beforeafter' },
  { label: 'Interior', value: 'interior' }
];

export const galleryImages = [
  { cat: 'haircut', url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80', title: 'Modern Fade' },
  { cat: 'beard', url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80', title: 'Beard Sculpt' },
  { cat: 'interior', url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80', title: 'Luxury Interior' },
  { cat: 'team', url: 'https://images.unsplash.com/photo-1593702288056-f583529a4a03?auto=format&fit=crop&w=900&q=80', title: 'Master Barbers' },
  { cat: 'beforeafter', url: 'https://images.unsplash.com/photo-1634449571010-02389ed2f68b?auto=format&fit=crop&w=900&q=80', title: 'Hair Transformation' },
  { cat: 'haircut', url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=80', title: 'Classic Style' },
  { cat: 'beard', url: 'https://images.unsplash.com/photo-1622290291468-a28bd0ba87b3?auto=format&fit=crop&w=900&q=80', title: 'Beard Art' },
  { cat: 'beforeafter', url: 'https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?auto=format&fit=crop&w=900&q=80', title: 'Before and After' }
];

export const teamMembers = [
  { name: 'John Smith', role: 'Master Barber', exp: '12 yrs', img: 'https://randomuser.me/api/portraits/men/32.jpg', social: ['fa-instagram', 'fa-x-twitter'] },
  { name: 'Michael Brown', role: 'Senior Stylist', exp: '8 yrs', img: 'https://randomuser.me/api/portraits/men/45.jpg', social: ['fa-instagram'] },
  { name: 'David Wilson', role: 'Beard Specialist', exp: '6 yrs', img: 'https://randomuser.me/api/portraits/men/22.jpg', social: ['fa-facebook-f'] },
  { name: 'James Taylor', role: 'Hair Artist', exp: '9 yrs', img: 'https://randomuser.me/api/portraits/men/75.jpg', social: ['fa-instagram', 'fa-whatsapp'] }
];

export const testimonials = [
  { name: 'Raj K.', rating: 5, text: 'Absolutely premium vibe. Best haircut in town.', img: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { name: 'Amit S.', rating: 5, text: 'Luxury grooming at its finest. The hot towel shave is epic.', img: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { name: 'Priya M.', rating: 4.5, text: 'My husband loved his makeover. Great service.', img: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { name: 'Vikram P.', rating: 5, text: 'Amazing barbers and atmosphere. Highly recommend.', img: 'https://randomuser.me/api/portraits/men/4.jpg' },
  { name: 'Suresh R.', rating: 5, text: 'Royal treatment, gold standard.', img: 'https://randomuser.me/api/portraits/men/5.jpg' },
  { name: 'Neha L.', rating: 5, text: 'The team understands modern styles. 10/10.', img: 'https://randomuser.me/api/portraits/women/6.jpg' }
];

export const blogPosts = [
  { title: 'Best Hairstyles for Men', date: 'May 10, 2025', excerpt: 'Trending cuts for this season and how to ask your barber for them.' },
  { title: 'Beard Care Tips', date: 'Apr 22, 2025', excerpt: 'Keep your beard fresh, healthy, and easy to style every morning.' },
  { title: 'Hair Styling Trends', date: 'Mar 15, 2025', excerpt: 'Modern texture, volume, and low-effort finishing techniques.' },
  { title: 'Grooming Guide', date: 'Feb 28, 2025', excerpt: 'A simple everyday routine for sharper skin, beard, and hair.' }
];

export const whyChoose = [
  'Experienced Barbers',
  'Premium Products',
  'Affordable Pricing',
  'Modern Equipment',
  'Clean Environment',
  'Customer Satisfaction'
];

export const faqs = [
  { q: 'Do I need an appointment?', a: 'Walk-ins are welcome, but appointments guarantee priority.' },
  { q: 'What services do you offer?', a: 'We offer haircuts, beard styling, facials, coloring, hair spa treatments, and grooming packages.' },
  { q: 'How long does a haircut take?', a: 'Most haircuts take around 35 to 45 minutes.' },
  { q: 'Which payment methods are accepted?', a: 'Cash, card, and UPI payments are accepted.' },
  { q: 'Can I cancel an appointment?', a: 'Yes. Please cancel at least 2 hours before your appointment time.' }
];

export const featureCards = [
  { icon: 'fa-gem', title: 'Loyalty Membership', text: 'Earn points' },
  { icon: 'fa-gift', title: 'Gift Cards', text: 'Give luxury' },
  { icon: 'fa-video', title: 'Barber Video', text: 'Watch process' },
  { icon: 'fa-instagram', title: 'Instagram Feed', text: brand.instagram, brandIcon: true }
];

export const bookingTimes = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

export const beforeAfter = {
  before: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
  after: 'https://images.unsplash.com/photo-1593702275687-f8b7bfa8e9e8?auto=format&fit=crop&w=1000&q=80'
};
