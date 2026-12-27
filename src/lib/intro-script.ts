/**
 * Marks the page before the first paint, so the first screen does not flash before its intro.
 * It plays once per visit, only on the home page, and never when motion is reduced.
 * The timer shows the page anyway if the intro could not start.
 */
export const introScript = `try{const d=document.documentElement;if(location.pathname==='/'&&!sessionStorage.getItem('intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('intro','1');d.dataset.intro='';setTimeout(()=>{delete d.dataset.intro},8000)}}catch{}`;
