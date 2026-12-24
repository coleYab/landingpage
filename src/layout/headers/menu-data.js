const menu_data = [
  {
    id: 1,
    mega_menu: false,
    has_dropdown: false,
    title: "About Us",
    link: "/about",
    active: "",
  },
  {
    id: 2,
    mega_menu: false,
    has_dropdown: false,
    title: "AI Academy",
    link: "/academy",
    active: "",
  },
  {
    id: 3,
    mega_menu: false,
    has_dropdown: true,
    title: "Services",
    link: "/service-details",
    active: "",
    sub_menus: [
      { title: "All Services Overview", link: "/service-details" },
      { title: "AI Consulting", link: "/service/ai-consulting" },
      { title: "AI Automations & Solutions", link: "/service/ai-automations" },
      { title: "AI Coaching", link: "/service/ai-coaching" },
    ],
  },
  {
    id: 4,
    mega_menu: false,
    has_dropdown: false,
    title: "Shop",
    link: "/shop",
    active: "",
  },
  {
    id: 5,
    mega_menu: false,
    has_dropdown: false,
    title: "Our Work",
    link: "/our-work",
    active: "",
  },
  {
    id: 6,
    mega_menu: false,
    has_dropdown: false,
    title: "Resources",
    link: "/resources",
    active: "",
  },
];

export default menu_data;
