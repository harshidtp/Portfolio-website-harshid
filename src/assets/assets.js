// src/assets/assets.js
import logo from './logo.png';
import arrow_icon from './arrow_icon.svg';
import bgImage1 from './bgImage1.png';
import bgImage2 from './bgImage2.png';
import hero_img from './hero_img.png';
import work_mobile_app from './work_mobile_app.png';
import work_fitness_app from './work_fitness_app.png';
import work_dashboard_management from './work_dashboard_management.png';
import logo_dark from './logo_dark.png';
import about_img from './about.jpg';
import bottle_img1 from './300l_bottle.png';
import bottle_img2 from './1l_bottle.png';
import bottle_img3 from './20l_bottle.png';
import footer_logo from './footer_logo.png';
import profile_img from './profile-img.png';
import watercraft from './watercraft.png';
import herbs from './herbs.png';
import logs from './logs.png';
import logo_js from './logo_js.png'
import logo_html from './logo_html.png'
import logo_css from './logo_css.svg'
import logo_react from './logo_react.png'
import logo_nextjs from './logo_nextjs.svg'
import logo_sql from './logo_sql.png'
import logo_php from './logo_php.png'
import code_icon from './code_icon.png';
import edu_icon  from './edu_icon.png';
import project_icon from './project_icon.png'

const assets = {
  logo,
  arrow_icon,
  bgImage1,
  bgImage2,
  hero_img,
  work_mobile_app,
  work_fitness_app,
  work_dashboard_management,
  logo_dark,
  about_img,
  bottle_img1,
  bottle_img2,
  bottle_img3,
  footer_logo,
  profile_img,
  watercraft,
  herbs,
  logs,
  logo_js,
  logo_html,
  logo_css,
  logo_react,
  logo_nextjs,
  logo_sql,
  logo_php,
  code_icon,
  edu_icon,
  project_icon


};

export default assets;

export const serviceData = [
  { icon: assets.web_icon, title: 'Web design', description: 'Web development is the process of building, programming...', link: '' },
  { icon: assets.mobile_icon, title: 'Digital Marketing', description: 'Marketing graduate skilled in digital marketing, SEO, and social media.', link: '' },
  { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
  { icon: assets.graphics_icon, title: 'Graphics design', description: 'Creative design solutions to enhance visual communication...', link: '' },
]

export const infoList = [
  { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript React Js, Next Js' },
  { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'MSc. Marketing Management' },
  { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
  assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];