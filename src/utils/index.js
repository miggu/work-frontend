import env from "@beam-australia/react-env";

export const extractFirstParagraphFromContent = ( content = [] )  => {
  const [{ paragraphs: [paragraph = []] = [] } = {}] = content.filter(
    ({ type }) => type === "paragraphs"
  );

  return paragraph
    .map(particle => (typeof particle === "object" ? particle.text : particle))
    .join("");
};

export const reduceTextByNumOfChars = (
  str = "",
  maxLen = 20,
  separator = " ",
  addElpisis
) => {
  if (str.length <= maxLen) return str;
  return `${str.substr(0, str.lastIndexOf(separator, maxLen))} ${
    addElpisis ? "..." : ""
  }`;
};

// Adding default to prepare app for future terms not added to the dictionary yet
export const slugDictionary = {
  "in-stock": "In Stock",
  "coming-soon": "Coming Soon",
  "sold-out": "Sold Out",
  tbc: "TBC",
  "in-store-first": "In Store First",
  "in-store-only": "In Store Only",
  delayed: "Delayed",
  raffle: "Raffle Release",
  "eu-shipping": "EU Shipping",
  "international-shipping": "Int'l Shipping",
  "uk-shipping": "UK Only Shipping",
  online: "Online",
  instore: "In Store",
  store: "In Store",
  "in-store": "In Store",
};

export const translateSlug = slug => slugDictionary[slug];

export const makeId = length => {
  var result = "";
  var characters = "0123456789abcdef01234567890123456789";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};


export const getUrl = (pathname = "/") =>
  `${env("BASE_URL") || "https://thesolesupplier.co.uk"}${pathname}`;

export const getCdnUrl = (pathname = "/") =>
  `${env("BASE_CDN_URL") || "https://cms-cdn.thesolesupplier.co.uk"}${pathname}`;

export const processStyleCode = stylecode =>
  stylecode ? stylecode.replace(/[^\w\s]/gi, "").toLowerCase() : "";

export const stripPrefix = (prefix = "", value = "") =>
  value.startsWith(prefix) ? value.replace(prefix, "") : undefined;

 export const STOCK_STATUS = {
  IN_STOCK: "in-stock",
  COMING_SOON: "coming-soon",
  SOLD_OUT: "sold-out",
  TBC: "tbc",
  IN_STORE_FIRST: "in-store-first",
  IN_STORE_ONLY: "in-store-only",
  DELAYED: "delayed",
  RAFFLE: "raffle",
  ONLINE: "online",
  IN_STORE: "instore",
  STORE: "Store"
}
