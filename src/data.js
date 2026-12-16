const make = (s) => s.split(';').map((x) => { const [id, name, price, art] = x.split('|'); return { id, name, price: +price, art }; });
export const tabs = { home: 'Home', wedding: 'Wedding Invitation', special: 'Special Occasions', theme: 'Theme Cards', scroll: 'Scroll Invitation', digital: 'Digital Invitation', services: 'Services' };
export const lists = {
  wedding: make('hindu|Hindu Wedding Cards|12;christian|Christian Wedding Cards|11;muslim|Muslim Wedding Cards|11;sikh|Sikh Wedding Cards|12;interfaith|Interfaith Wedding Cards|10;exclusive|Exclusive Wedding Cards|18;traditional|Traditional Wedding Cards|9;newstyle|New Style Wedding Cards|8;envelope|Envelope Wedding Cards|15;elegant|Elegant Faith Wedding Cards|10;nepali|Nepali Wedding Cards|9'),
  simple: make('pink|Simple Red and Yellow Card Invite with Bride And Groom Names|5;tree|Red Vertical Personal Invite with Bride And Groom Names|7;ganesh|Red Card with Bride And Groom Names|6;white|White Floral Personal Invite with Bride And Groom Names|7.5;vinayagar|Brown with Vinayagar Picture Invite with Bride And Groom Names|7;maroon|Maroon Card with Rangoli Theme Invite|9'),
  theme: make('beach|Beach Theme Cards|10;birds|Birds Theme Cards|9;palace|Palace Theme Cards|12;om|Hindu Wedding Cards|8;luxury|Luxury Cards|20;floral|Floral Wedding Cards|11'),
  special: make('birthday|Birthday Invitation|6|🎂;engage|Engagement Invitation|9|💍;house|Housewarming Invitation|7|🏡;baby|Baby Shower Invitation|7|🍼;anniv|Anniversary Invitation|8|🥂'),
  scroll: make('s1|Royal Scroll Invitation|45|👑;s2|Floral Scroll Invitation|35|🌸;s3|Peacock Scroll Invitation|40|🦚'),
  digital: make('d1|E-Card Invitation|499|💌;d2|Video Invitation|1499|🎬;d3|Wedding Website Invite|2499|🌐'),
};
export const all = Object.values(lists).flat();
export const inr = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
