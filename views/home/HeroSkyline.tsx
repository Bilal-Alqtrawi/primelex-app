import { useId } from "react";
import Logo from "@/components/Logo";
import styles from "./HeroSkyline.module.css";

// The three landmarks stay within the middle 600 units, visible even on phones.
const KINGDOM = "M555 260V82Q555 38 564 14H636Q645 38 645 82V260Z M569 20C581 121 619 121 631 20Z";
const PIF = "M352 260V88L366 47L396 32L412 80V260Z";
const FAISALIAH =
  "M775 260L789 177H851L865 260Z M791 171L803 119H837L849 171Z M804 114L811 87H829L836 114Z";

// A second row of rooftops gives depth between the towers.
const DISTRICT =
  "M0 260V210H41V184H69V206H108V168H140V201H176V182H219V199H270V157H305V181H351V260Z" +
  "M411 260V177H441V198H474V157H507V187H530V165H555V260Z" +
  "M645 260V178H674V149H702V183H734V164H766V200H790V260Z" +
  "M852 260V179H899V144H930V194H986V165H1025V190H1050V174H1084V203H1126V184H1160V213H1200V260Z";

const NEIGHBOURS =
  "M55 260V216H95V260Z M151 260V162L165 152H189V260Z M201 260V183H237V260Z" +
  "M247 260V127L279 105L286 260Z M293 260V160L321 135L346 154V260Z" +
  "M420 260V123L447 97L463 129V260Z M474 260V192H513V260Z M519 260V145H546V260Z" +
  "M655 260V201H693V260Z M706 260V125L745 140V260Z M751 260V189H777V260Z" +
  "M871 260V159H894V260Z M908 260V191H940V260Z M948 260V132L961 114L984 124V260Z" +
  "M990 260V202H1039V260Z M1061 260V161H1091V260Z M1112 260V214H1168V260Z";

/** The Riyadh skyline at the foot of the hero: a beam from the PrimeLex mark sweeps across it,
 *  lighting each tower as it passes. Only transforms move (styles.window and styles.lit), so it
 *  costs no repaints; it pauses off screen and stands still under [data-lite] and reduced motion. */
export default function HeroSkyline() {
  const id = useId().replace(/:/g, "");
  const towers = `${id}-towers`;

  return (
    <div data-loop aria-hidden="true" className={styles.skyline}>
      <svg className={styles.base} viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id={`${id}-fade`} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".63" />
            <stop offset=".65" stopColor="currentColor" stopOpacity=".32" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".12" />
          </linearGradient>
          <radialGradient id={`${id}-globe`} cx=".34" cy=".28" r=".75">
            <stop stopColor="var(--primary)" stopOpacity=".35" />
            <stop offset="1" stopColor="var(--primary)" />
          </radialGradient>
          <linearGradient id={`${id}-lit`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--primary)" }} stopOpacity=".95" />
            <stop offset=".55" style={{ stopColor: "var(--primary)" }} stopOpacity=".35" />
            <stop offset="1" style={{ stopColor: "var(--primary)" }} stopOpacity=".08" />
          </linearGradient>
          <pattern id={`${id}-windows`} width="8" height="10" patternUnits="userSpaceOnUse">
            <rect x="2" y="3" width="2.4" height="3" fill="#fff" opacity=".7" />
          </pattern>
          <pattern id={`${id}-floors`} width="6" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 0H6V5" fill="none" stroke="var(--background)" strokeWidth="1.3" />
          </pattern>
          <g id={towers}>
            <path d={KINGDOM} fillRule="evenodd" />
            <path d={PIF} />
            <path d={FAISALIAH} />
            <path d={NEIGHBOURS} opacity=".54" />
          </g>
          <g id={`${id}-details`}>
            <g fill="currentColor" opacity=".22">
              <path d="M555 260V82Q555 38 564 14L568 260Z M645 260V82Q645 38 636 14L632 260Z" />
              <path d="M352 88L366 47L376 143L352 260Z M396 32L412 80V260L388 191Z" />
              <path d="M820 87L829 87L865 260H820Z M447 97L463 129V260H438Z M321 135L346 154V260H312Z" />
            </g>
            <g fill="none" stroke="var(--background)" strokeWidth="1.25" opacity=".75">
              <path d="M565 20C579 129 621 129 635 20 M562 59V260 M638 59V260 M571 64V260 M629 64V260" />
              <path d="M352 88L396 32L388 191L412 80L366 47L376 143L352 88 M352 260L376 143L388 191L412 260 M376 143L412 80" />
              <path d="M820 87V260 M804 114L829 87 M803 119L849 171 M837 119L791 171 M789 177L856 217H782L862 257 M851 177L782 217L856 217L778 257" />
            </g>
            <g stroke="currentColor" fill="none" strokeWidth="2" opacity=".63">
              <path d="M770 260L820 42L870 260 M820 42V24 M802 116H838 M788 174H852" />
              <path d="M352 88L366 47L396 32L412 80 M247 127L279 105 M420 123L447 97L463 129" />
            </g>
            <path
              d="M564 17H636 M804 116H836 M790 174H850 M366 47L396 32"
              stroke="var(--primary)"
              strokeWidth="2.5"
            />
            <circle cx="820" cy="73" r="11" fill={`url(#${id}-globe)`} />
          </g>
        </defs>
        <path d={DISTRICT} fill="currentColor" opacity=".12" />
        <use href={`#${towers}`} fill={`url(#${id}-fade)`} />
        <use href={`#${towers}`} fill={`url(#${id}-floors)`} opacity=".66" />
        <use href={`#${id}-details`} />
      </svg>

      {/* The beam: a window that crosses the skyline, holding a lit copy of it that moves the other way. */}
      <div className={styles.window}>
        <div className={styles.lit}>
          <span className={styles.ray} />
          <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
            <use href={`#${towers}`} fill={`url(#${id}-lit)`} />
            <use href={`#${towers}`} fill={`url(#${id}-windows)`} />
            <use href={`#${id}-details`} />
          </svg>
        </div>
      </div>

      <span className={styles.beacon}>
        <Logo className="size-full" />
      </span>
    </div>
  );
}
