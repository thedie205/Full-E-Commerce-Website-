import Gamepad from "../../public/assets/Gamepad.png";
import Keyboard from "../../public/assets/Keyboard.png";
import IPSLCD from "../../public/assets/IPSLCD.png";
import Comfort from "../../public/assets/Comfort.png";
import coat from "../../public/assets/coat.png";
import Gucci from "../../public/assets/Gucci.png";
import RGB from "../../public/assets/RGB.png";
import BookSelf from "../../public/assets/BookSelf.png";
const ProductCarousel = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 154,
    discount: 40,
    image: Gamepad,
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
    
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    description:'PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.',
    price: 900,
    oldPrice: 980,
    discount: 20,
    image: Keyboard,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: 20,
    image: IPSLCD,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 4,
    name: "S-Series Comfort Chair ",
    price: 900,
    oldPrice: 980,
    discount: 20,
    image: Comfort,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 5,
    name: "The north coat",
    price: 900,
    oldPrice: 980,
    discount: 20,
    image:coat,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 6,
    name: "Gucci duffle bag",
    price: 900,
    oldPrice: 980,
    discount: 20,
    image: Gucci,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 7,
    name: "RGB liquid CPU Cooler",
    price: 900,
    oldPrice: 980,
    discount: 20,
    image: RGB,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  },
  {
    id: 8,
    name: "Small BookSelf",
    price: 900,
    oldPrice: 980,
    discount: 20,
    image: BookSelf,
    size: [
      {id: 1, name: 'XS'},
      {id: 2, name: 'S'},
      {id: 3, name: 'M'},
      {id: 4, name: 'L'},
      {id: 5, name: 'XL'},
    ],
    Stock: 10,
    color:[
      {id: 1, name: 'Powder Blue', hex: '#A0BCE0'},
      {id: 2, name: 'Salmon ', hex: '#E07575'},
    ]
  }
];

export function getProducts() {
  return [...ProductCarousel];
}

export function getProductById(id) {
  return ProductCarousel.find((p) => p.id === Number(id));
}