var map = L.map('map').setView([0, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);





var marker = L.marker([0, 0]).addTo(map);

function showLocation() {
  var lat = document.getElementById("lat").value;
  var lon = document.getElementById("lon").value;

  var newLatLng = [lat, lon];

  marker.setLatLng(newLatLng);
  map.flyTo(newLatLng, 10, {
    animate: true,
    duration: 1.5
  });
}

