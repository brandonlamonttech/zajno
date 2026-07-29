const rawHomeAsset = (path) => `/assets/raw-home/external/images.prismic.io/${path}`;

export const projectImages = {
  acquire: rawHomeAsset("ac5ocpGXnQHGZNDB_cover_acquire_d_black&white@2x_38f1bd4b95b6.png"),
  evergreen: rawHomeAsset("ac5oVpGXnQHGZNC8_cover_home_evergreen_m_d771b623ee26.png"),
  finance: rawHomeAsset("ac5oPJGXnQHGZNC2_cover_home_8finance_m_black&white_9e2ca7f0d212.png"),
  gentlerain: rawHomeAsset("ac5oupGXnQHGZNDR_cover_home_gentlerain_m_black&white_a6a5da3e231c.png"),
  brightmark: rawHomeAsset("6f70dcdb-98b1-49a7-a560-aab663009504_cover_home_brightmark_m_black&white_b4b8e0cad139.webp"),
};

export const heroImage = rawHomeAsset(
  "d395af2d-5b83-43ef-ba86-076b0619e7b1_01_001_m_playground_black&white_f84d63c9d15f.webp"
);

export const studioImage = rawHomeAsset(
  "e1cc0d2c-b465-456f-bf6b-56847e55d2d0_01_002_m_playground_black&white_0e14db2af132.webp"
);

export const projects = [
  {
    no: "01",
    name: "Acquire",
    category: "Marketplace",
    role: "Full-cycle product development",
    awards: ["Product Hunt x 1", "Awwwards x 2", "CSS x 4"],
    image: projectImages.acquire,
    href: "/work/acquire",
  },
  {
    no: "02",
    name: "Evergreen",
    category: "Biotech",
    role: "Full-cycle website creation",
    awards: ["Awwwards x 1", "CSSDA x 4", "Dribbble Select x 1"],
    image: projectImages.evergreen,
    href: "/work/evergreen",
  },
  {
    no: "03",
    name: "8Finance",
    category: "Crypto",
    role: "Full-cycle website creation, branding",
    awards: ["Awwwards x 1", "CSSDA x 4"],
    image: projectImages.finance,
    href: "/work/8finance",
  },
  {
    no: "04",
    name: "Gentlerain.ai",
    category: "Educational",
    role: "Full-cycle website creation",
    awards: ["Awwwards x 2", "CSSDA x 3", "FWA x 1"],
    image: projectImages.gentlerain,
    href: "/work/gentelrain",
  },
  {
    no: "05",
    name: "Brightmark",
    category: "Technology",
    role: "Design & development of the website's 3 pages",
    awards: ["Awwwards x 1", "CSSDA x 3"],
    image: projectImages.brightmark,
    href: "/work/brightmark",
  },
];

export const services = [
  "Web Design",
  "Web Development",
  "Mobile Apps",
  "Branding",
  "Motion Graphics",
  "3D Illustration",
  "Sound Design",
  "Webflow",
];

export const stats = ["Founded 2015", "Clients 300+", "Countries 12", "Awwwards 62", "Team 28"];

export const playgroundItems = [
  {
    title: "Motion.ed",
    meta: "2023",
    image: rawHomeAsset("c9032888-8018-4dee-98d0-9981573ecca5_01_01_m_c33a652d0a3e.webp"),
  },
  {
    title: "The power of sound",
    meta: "2019",
    image: "/assets/playground/windmills.webp",
  },
  {
    title: "TL/E",
    meta: "2023",
    image: rawHomeAsset("16c30592-d953-45ea-93c9-4b0c2d71d5bd_01_03_m_7600469fc82a.webp"),
  },
  {
    title: "Zajno Grid",
    meta: "2018",
    image: rawHomeAsset("3f851f9e-30a6-43e9-a233-81cd8b3eb52f_01_04_m_55bb4cf09164.webp"),
  },
  {
    title: "Playlists",
    meta: "2020",
    image: rawHomeAsset("f7e2c80c-c8cb-4c4c-a97c-cbb70dc0b8d3_01_05_m_1b62be5a9ff7.webp"),
  },
  {
    title: "Journey",
    meta: "Coming soon",
    image: rawHomeAsset("b25b0102-b071-497e-8c2c-ecb969d57bd2_01_06_m_6c35afe4dac1.webp"),
  },
];
