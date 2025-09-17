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
//
// console.log("Average rate:", averageRate(freelancers));
//
function freelancerCard(freelancer) {
  const { name, occupation, rate } = freelancer;
  const $article = document.createElement("article"); //I originally used backticks but later corrected this to quotations because it needs to be a string.
  $article.classList.add("card"); //Corrected as well.

  $article.innerHTML = `
    <p>Name: ${name}</p>
    <p class="occupation">Occupation: ${occupation}</p>
    <p>Rate: ${rate}/hr</p>
    `;
  return $article;
}

function Cards() {
  const $container = document.createElement("article");
  $container.classList.add("cards");

  const $cards = freelancers.map(freelancerCard);
  $container.replaceChildren(...$cards);

  return $container;
}

function averageRateComponent(freelancers) {
  const avg = averageRate(freelancers).toFixed(2); // Round to 2 decimal places
  const $section = document.createElement("section");
  $section.classList.add("average-rate");

  $section.innerHTML = `
    <h3>Average Rate: $${avg} per hour</h3>
  `;

  return $section;
}

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancers</h1>
    <div id="average-rate"></div>
    <div id="freelancer-list"></div>
  `;

  const $rateSection = $app.querySelector("#average-rate");
  $rateSection.replaceWith(averageRateComponent(freelancers));

  const $list = $app.querySelector("#freelancer-list");
  $list.replaceWith(Cards());
}

render();
