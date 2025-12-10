const temp = [
  { value: "product:tss_test_product_007", type: "like", class: "item" },
  { value: "product:tss_test_product_006", type: "like", class: "item" },
  {
    value: "product:nike-air-max-270-black-multi-ah6789-023",
    type: "like",
    class: "item"
  },
  {
    value:
      "article:crowd-sourced-documentary-explains-mystery-of-sneakers-on-telephone-wires",
    type: "like",
    class: "item"
  },
  { value: "article:new-article-123", type: "like", class: "item" }
];



const func1 = arr =>  arr.map(({ type, value }) => value);         


describe("func1", () => { 
  it('works', () => {
     console.log(func1(temp))
  })
} )