/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function freelancer() {
  const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
  const randomOccupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const randomRate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min; //I did it this way because there's min and max values assigned to the PRICE_RANGE object. It's an object unlike the arrays for NAMES, OCCUPATIONS.

  return { name: randomName, occupation: randomOccupation, rate: randomRate };
}

const freelancers = Array.from({ length: NUM_FREELANCERS }, freelancer); //This creates an array of NUM_FREELANCERS freelancer objects according to my notes from lecture.
console.log(freelancers); //I confirmed this creates an array of objects from 0 - 99.

function averageRate(freelancers) {
  let totalRate = 0;

  for (let i = 0; i < freelancers.length; i++) {
    totalRate += freelancers[i].rate;
  }
  return totalRate / freelancers.length;
}
