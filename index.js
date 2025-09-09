import init from "./init.js";
import modules from "./modules/index.js";

var toHTML = init([
  modules.attributes,
  modules.props,
  modules.class,
  modules.style,
  modules.dataset,
]);

export default toHTML;
