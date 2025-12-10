import 'url-polyfill';
import arrayIncludes from 'array-includes';
import objectAssign from 'object.assign';

const loadObjectValues = () => {
  if (Object.values === undefined)
    Object.values = object => Object.keys(object).map(key => object[key]);
};

const loadSVGAnimatedStringIndexOf = () => {
  if (typeof SVGAnimatedString !== undefined &&
      SVGAnimatedString.prototype.indexOf === undefined)
    SVGAnimatedString.prototype.indexOf = function () {
      return this.baseVal.indexOf.apply(this.baseVal, arguments);
    };
};

const loadPolyfill = () => {
  loadObjectValues();
  loadSVGAnimatedStringIndexOf();
  arrayIncludes.shim();
  objectAssign.shim();
};

export default loadPolyfill;
