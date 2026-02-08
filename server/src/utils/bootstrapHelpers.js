// Bootstrap 5.3 component list
const BOOTSTRAP_COMPONENTS = {
  accordion: true,
  alert: true,
  badge: true,
  breadcrumb: true,
  button: true,
  buttonGroup: true,
  card: true,
  carousel: true,
  closeButton: true,
  collapse: true,
  dropdown: true,
  form: true,
  inputGroup: true,
  listGroup: true,
  modal: true,
  navs: true,
  navbar: true,
  offcanvas: true,
  pagination: true,
  popovers: true,
  progress: true,
  spinners: true,
  table: true,
  tabs: true,
  toasts: true,
  tooltips: true
};

export const generateScssVariables = (colors = {}, spacing = {}, variables = {}, components = []) => {
  let scss = `// Bootstrap 5.3 Custom Variables\n// Auto-generated customization\n\n`;

  // Import Bootstrap functions first
  scss += `// Bootstrap Functions\n`;
  scss += `@import "bootstrap/scss/functions";\n\n`;

  // Color variables (must come after functions, before variables)
  if (Object.keys(colors).length > 0) {
    scss += `// Custom Colors\n`;
    Object.entries(colors).forEach(([key, value]) => {
      scss += `$${key}: ${value} !default;\n`;
    });
    scss += `\n`;
  }

  // Spacing variables
  if (Object.keys(spacing).length > 0) {
    scss += `// Custom Spacing\n`;
    Object.entries(spacing).forEach(([key, value]) => {
      scss += `$spacer-${key}: ${value} !default;\n`;
    });
    scss += `\n`;
  }

  // Additional variables
  if (Object.keys(variables).length > 0) {
    scss += `// Custom Variables\n`;
    Object.entries(variables).forEach(([key, value]) => {
      scss += `$${key}: ${value} !default;\n`;
    });
    scss += `\n`;
  }

  // Import Bootstrap variables and core
  scss += `// Bootstrap Core\n`;
  scss += `@import "bootstrap/scss/variables";\n`;
  scss += `@import "bootstrap/scss/variables-dark";\n`;
  scss += `@import "bootstrap/scss/maps";\n`;
  scss += `@import "bootstrap/scss/mixins";\n`;
  scss += `@import "bootstrap/scss/root";\n\n`;

  // Reboot (reset CSS)
  scss += `// Reboot\n`;
  scss += `@import "bootstrap/scss/reboot";\n\n`;

  if (components.length === 0 || components.includes('all')) {
    scss += `// All Bootstrap Components\n`;
    scss += `@import "bootstrap/scss/type";\n`;
    scss += `@import "bootstrap/scss/images";\n`;
    scss += `@import "bootstrap/scss/containers";\n`;
    scss += `@import "bootstrap/scss/grid";\n`;
    scss += `@import "bootstrap/scss/tables";\n`;
    scss += `@import "bootstrap/scss/forms";\n`;
    scss += `@import "bootstrap/scss/buttons";\n`;
    scss += `@import "bootstrap/scss/transitions";\n`;
    scss += `@import "bootstrap/scss/dropdown";\n`;
    scss += `@import "bootstrap/scss/button-group";\n`;
    scss += `@import "bootstrap/scss/nav";\n`;
    scss += `@import "bootstrap/scss/navbar";\n`;
    scss += `@import "bootstrap/scss/card";\n`;
    scss += `@import "bootstrap/scss/accordion";\n`;
    scss += `@import "bootstrap/scss/breadcrumb";\n`;
    scss += `@import "bootstrap/scss/pagination";\n`;
    scss += `@import "bootstrap/scss/badge";\n`;
    scss += `@import "bootstrap/scss/alert";\n`;
    scss += `@import "bootstrap/scss/progress";\n`;
    scss += `@import "bootstrap/scss/list-group";\n`;
    scss += `@import "bootstrap/scss/close";\n`;
    scss += `@import "bootstrap/scss/toasts";\n`;
    scss += `@import "bootstrap/scss/modal";\n`;
    scss += `@import "bootstrap/scss/tooltip";\n`;
    scss += `@import "bootstrap/scss/popover";\n`;
    scss += `@import "bootstrap/scss/carousel";\n`;
    scss += `@import "bootstrap/scss/spinners";\n`;
    scss += `@import "bootstrap/scss/offcanvas";\n`;
    scss += `@import "bootstrap/scss/placeholders";\n`;
    scss += `@import "bootstrap/scss/helpers";\n`;
  } else {
    scss += `// Selected Components\n`;
    scss += `@import "bootstrap/scss/type";\n`;
    scss += `@import "bootstrap/scss/images";\n`;
    scss += `@import "bootstrap/scss/containers";\n`;
    scss += `@import "bootstrap/scss/grid";\n`;
    if (components.includes('accordion')) scss += `@import "bootstrap/scss/accordion";\n`;
    if (components.includes('alert')) scss += `@import "bootstrap/scss/alert";\n`;
    if (components.includes('badge')) scss += `@import "bootstrap/scss/badge";\n`;
    if (components.includes('button')) scss += `@import "bootstrap/scss/buttons";\n`;
    if (components.includes('card')) scss += `@import "bootstrap/scss/card";\n`;
    if (components.includes('carousel')) scss += `@import "bootstrap/scss/carousel";\n`;
    if (components.includes('dropdown')) scss += `@import "bootstrap/scss/dropdown";\n`;
    if (components.includes('form')) scss += `@import "bootstrap/scss/forms";\n`;
    if (components.includes('listGroup')) scss += `@import "bootstrap/scss/list-group";\n`;
    if (components.includes('modal')) scss += `@import "bootstrap/scss/modal";\n`;
    if (components.includes('navbar')) scss += `@import "bootstrap/scss/navbar";\n`;
    if (components.includes('pagination')) scss += `@import "bootstrap/scss/pagination";\n`;
    if (components.includes('progress')) scss += `@import "bootstrap/scss/progress";\n`;
    if (components.includes('table')) scss += `@import "bootstrap/scss/tables";\n`;
    if (components.includes('tooltip')) scss += `@import "bootstrap/scss/tooltip";\n`;
    if (components.includes('offcanvas')) scss += `@import "bootstrap/scss/offcanvas";\n`;
    scss += `@import "bootstrap/scss/helpers";\n`;
  }

  scss += `\n// Utilities\n`;
  scss += `@import "bootstrap/scss/utilities";\n`;

  return scss;
};

export const selectBootstrapComponents = (components = []) => {
  let js = `// Bootstrap 5.3 Custom JS Bundle\n`;
  js += `// Auto-generated component selection\n\n`;
  js += `const selectedComponents = [`;

  const selectedList = components.length === 0 ? Object.keys(BOOTSTRAP_COMPONENTS) : components;
  selectedList.forEach((component, index) => {
    js += index === 0 ? `'${component}'` : `, '${component}'`;
  });

  js += `];\n\n`;
  js += `// Import Bootstrap components\n`;
  js += `export const loadedComponents = selectedComponents;\n`;
  js += `export default selectedComponents;\n`;

  return js;
};

export const getBootstrapComponents = () => {
  return BOOTSTRAP_COMPONENTS;
};
