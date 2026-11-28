/// <reference types="astro/client" />

declare module "*.astro" {
  const Component: any;
  export default Component;
}

declare namespace astroHTML.JSX {
  interface IntrinsicElements {
    'ui-tabs': any;
    'ui-modal': any;
    'ui-dropdown': any;
  }
}
