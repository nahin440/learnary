import {
  RiBookOpenFill, RiGraduationCapFill, RiHeartPulseFill, RiToolsFill,
  RiBankFill, RiBuilding4Fill, RiStarFill, RiTranslate2, RiCalculatorFill,
  RiFlashlightFill, RiFlaskFill, RiLeafFill, RiCodeSSlashFill, RiEarthFill,
  RiFocus3Fill, RiFireFill, RiMedalFill, RiTeamFill, RiMoonClearFill,
  RiTrophyFill, RiCalendarCheckFill, RiAlarmFill, RiFileEditFill,
  RiBarChartBoxFill, RiChat1Fill, RiVipCrownFill, RiAwardFill,
  RiBookletFill, RiPercentFill, RiFileTextFill,
} from "react-icons/ri";
import type { IconType } from "react-icons";

/**
 * Central registry mapping semantic string keys (stored in JSON data)
 * to react-icons components. Keeps all icon data-driven while avoiding
 * emoji anywhere in the source or rendered output.
 */
export const ICONS: Record<string, IconType> = {
  // Exams
  book: RiBookOpenFill,
  graduation: RiGraduationCapFill,
  medical: RiHeartPulseFill,
  engineering: RiToolsFill,
  government: RiBuilding4Fill,
  bank: RiBankFill,
  star: RiStarFill,
  university: RiGraduationCapFill,

  // Subjects
  bangla: RiTranslate2,
  english: RiTranslate2,
  math: RiCalculatorFill,
  physics: RiFlashlightFill,
  chemistry: RiFlaskFill,
  biology: RiLeafFill,
  ict: RiCodeSSlashFill,
  gk: RiEarthFill,

  // Achievements
  target: RiFocus3Fill,
  fire: RiFireFill,
  hundred: RiMedalFill,
  speed: RiFlashlightFill,
  social: RiTeamFill,
  night: RiMoonClearFill,
  trophy: RiTrophyFill,
  calendar: RiCalendarCheckFill,

  // Notifications
  reminder: RiAlarmFill,
  announcement: RiFileEditFill,
  report: RiBarChartBoxFill,
  reply: RiChat1Fill,

  // Leaderboard ranks
  gold: RiVipCrownFill,
  silver: RiAwardFill,
  bronze: RiAwardFill,
  medal: RiMedalFill,

  // Misc
  streak: RiFireFill,
  percent: RiPercentFill,
  notes: RiFileTextFill,
  badge: RiBookletFill,
};

/** Returns the icon component for a given key, falling back to a star. */
export function getIcon(key: string): IconType {
  return ICONS[key] || RiStarFill;
}

/** Convenience renderer: <Icon name="fire" className="..." /> */
export function Icon({ name, className }: { name: string; className?: string }) {
  const Comp = getIcon(name);
  return <Comp className={className} />;
}
