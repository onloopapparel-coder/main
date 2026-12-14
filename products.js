// ===================================================================
//  ON LOOP — the only file you need to edit.
//  Change text between the quotes, save, and re-upload the folder.
// ===================================================================

const SHOP = {
  // Paste the Google Apps Script web-app URL here (see SETUP-GUIDE.html).
  // Leave empty and orders will open as a pre-filled email instead.
  orderUrl: "https://script.google.com/macros/s/AKfycbwbCZiAhFuAglqeq2kI8bbPeVlGK7OP6wMayprtP6aTfitfNN1-9Wkrp_KFGqcWwq96/exec",

  email: "onloopapparel@gmail.com",        // where orders/questions go
  whatsapp: "923222429103",         // country code + number, no + or spaces. "" to hide
  instagram: "https://instagram.com/onloopapparel",

  currency: "Rs",
  deliveryKarachi: 300,
  deliveryOtherCities: 500
};

// One block per product. Copy a block to add a new one.
// image: put the photo in the "images" folder and write its name here.
const PRODUCTS = [
  {
    id: "loop-quarterzip-midnight-blue",
    name: "Loop Quarterzip",
    colour: "Midnight Blue",
    category: "Outerwear",
    price: 4995,
    sizes: ["S", "M", "L"],
    image: "images/midnightblue.jpg",
    sizeChart: "images/sizechart.png",
    description: "Unisex style designed for an oversized, boxy look.",
  },
    {
    id: "loop-quarterzip-merlot",
    name: "Loop Quarterzip",
    colour: "Merlot",
    category: "Outerwear",
    price: 4995,
    sizes: ["S", "M", "L"],
    image: "images/merlot.jpg",
      sizeChart: "images/sizechart.png",
    description: "Unisex style designed for an oversized, boxy look.",
  },
  
    {
    id: "loop-quarterzip-oatmeal",
    name: "Loop Quarterzip",
    colour: "Oatmeal",
    category: "Outerwear",
    price: 4995,
    sizes: ["S", "M", "L"],
    image: "images/oatmeal.jpg",
      sizeChart: "images/sizechart.png",
    description: "Unisex style designed for an oversized, boxy look.",
  },
  
    {
    id: "loop-quarterzip-kohl-black",
    name: "Loop Quarterzip",
    colour: "Kohl Black",
    category: "Outerwear",
    price: 4995,
    sizes: ["S", "M", "L"],
    image: "images/kohlblack.jpg",
      sizeChart: "images/sizechart.png",
    description: "Unisex style designed for an oversized, boxy look.",
  },

];
