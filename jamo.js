function showDetails(service) {
  const details = {
    roomService: "Our 24/7 room service offers gourmet meals, snacks, and beverages delivered to your room.",
    spa: "Relax in our luxury spa with massages, facials, and wellness treatments.",
    gym: "Stay fit during your stay with our fully equipped gym and personal trainers.",
    restaurant: "Enjoy world-class cuisine at our rooftop restaurant with ocean views.",
  };

  const serviceDetails = document.getElementById("serviceDetails");
  serviceDetails.innerHTML = `<p>${details[service]}</p>`;
}
