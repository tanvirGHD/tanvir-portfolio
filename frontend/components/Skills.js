import { SiExpress, SiFigma, SiFirebase, SiGit, SiHtml5, SiJavascript, SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostman, SiReact, SiShopify, SiSquarespace, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { FiCode } from 'react-icons/fi';
const ICONS = [['next',SiNextdotjs],['react',SiReact],['node',SiNodedotjs],['mongo',SiMongodb],['typescript',SiTypescript],['javascript',SiJavascript],['html',SiHtml5],['shopify',SiShopify],['liquid',SiShopify],['squarespace',SiSquarespace],['express',SiExpress],['nest',SiNestjs],['git',SiGit],['firebase',SiFirebase],['tailwind',SiTailwindcss],['figma',SiFigma],['postman',SiPostman]];

export function Skills({ items }) {
  return <ul className="skills">{items.map(s => {
    const Icon = ICONS.find(([k]) => s.name?.toLowerCase().includes(k))?.[1] || FiCode;
    return <li key={s.id}><Icon />{s.name}</li>;
  })}</ul>;
}
