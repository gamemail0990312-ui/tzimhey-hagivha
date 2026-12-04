const plantsData = [
  {
    id: 1,
    name: "מונסטרה דליסיוזה",
    category: "בית",
    price: 129,
    oldPrice: 169,
    badge: "מבצע",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
    light: "אור עקיף בהיר",
    water: "פעם בשבוע",
    description: "צמח בית טרופי מרשים בעל עלים גדולים ומחוררים. קל לגידול ומוסיף נוכחות דרמטית לכל חלל."
  },
  {
    id: 2,
    name: "פיקוס כינורי",
    category: "בית",
    price: 189,
    oldPrice: null,
    badge: "חדש",
    image: "https://images.unsplash.com/photo-1597055181300-e3633a917c9c?auto=format&fit=crop&w=600&q=80",
    light: "אור מלא ללא שמש ישירה",
    water: "כשהאדמה יבשה למגע",
    description: "עץ בית פופולרי עם עלים רחבים בצורת כינור. אידיאלי לפינות מוארות בסלון."
  },
  {
    id: 3,
    name: "סנסיווריה (לשון החותנת)",
    category: "סוקולנטים",
    price: 69,
    oldPrice: 89,
    badge: "מבצע",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80",
    light: "צל חלקי עד אור מלא",
    water: "פעם בשבועיים-שלושה",
    description: "צמח עמיד במיוחד המטהר את האוויר ודורש תחזוקה מינימלית. מושלם למתחילים ולחדרי שינה."
  },
  {
    id: 4,
    name: "רוזמרין רפואי",
    category: "תבלין",
    price: 25,
    oldPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80",
    light: "שמש מלאה",
    water: "בינונית",
    description: "צמח תבלין ריחני ועמיד המתאים למרפסת שמש ולגינה. מצוין לבישול, צלייה וחליטות."
  },
  {
    id: 5,
    name: "עץ זית ננסי מעוצב",
    category: "מרפסת",
    price: 249,
    oldPrice: 299,
    badge: "מבצע",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
    light: "שמש מלאה",
    water: "פעמיים בשבוע בקיץ",
    description: "עץ זית ים-תיכוני קלאסי בעיצוב כדורי, מתאים למרפסות שמש וגינות גג."
  },
  {
    id: 6,
    name: "אלוורה רפואית",
    category: "סוקולנטים",
    price: 45,
    oldPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
    light: "אור בהיר / שמש חלקית",
    water: "מעט מאוד",
    description: "סוקולנט שימושי ובריא בעל עלים בשרניים המכילים ג'ל טבעי להרגעת העור."
  },
  {
    id: 7,
    name: "בזיליקום מתוק",
    category: "תבלין",
    price: 19,
    oldPrice: null,
    badge: "פופולרי",
    image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=600&q=80",
    light: "שמש חלקית עד מלאה",
    water: "סדירה (לשמור על לחות)",
    description: "תבלין ארומטי טרי למטבח האיטלקי, לפסטות, סלטים והכנת פסטו ביתי."
  },
  {
    id: 8,
    name: "בוגנוויליה פורחת",
    category: "מרפסת",
    price: 95,
    oldPrice: 120,
    badge: "מבצע",
    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?auto=format&fit=crop&w=600&q=80",
    light: "שמש מלאה",
    water: "בינונית",
    description: "מטפס פורח בשלל צבעים עזים המעניק מראה פסטורלי וים-תיכוני למרפסת ולפרגולה."
  }
];
