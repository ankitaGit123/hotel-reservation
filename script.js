const hotelDiv = document.getElementById("hotel");
let hotel = [];

/* ---------- Create Hotel ---------- */
function createHotel() {
  hotel = [];
  for (let floor = 1; floor <= 10; floor++) {
    let rooms = [];
    let count = floor === 10 ? 7 : 10;

    for (let i = 1; i <= count; i++) {
      let roomNumber = floor === 10 ? 1000 + i : floor * 100 + i;
      rooms.push({
        roomNumber,
        floor,
        position: i,
        booked: false
      });
    }
    hotel.push(rooms);
  }
  renderHotel();
}

/* ---------- Render UI ---------- */
function renderHotel() {
  hotelDiv.innerHTML = "";

  for (let i = hotel.length - 1; i >= 0; i--) {
    let floorDiv = document.createElement("div");
    floorDiv.className = "floor";

    let label = document.createElement("div");
    label.className = "floor-label";
    label.innerText = `Floor ${i + 1}`;

    let roomsDiv = document.createElement("div");
    roomsDiv.className = "rooms";

    hotel[i].forEach(room => {
      let roomDiv = document.createElement("div");
      roomDiv.className = "room" + (room.booked ? " booked" : "");
      roomDiv.innerText = room.roomNumber;
      roomsDiv.appendChild(roomDiv);
    });

    floorDiv.appendChild(label);
    floorDiv.appendChild(roomsDiv);
    hotelDiv.appendChild(floorDiv);
  }
}

/* ---------- Travel Time ---------- */
function travelTime(rooms) {
  let minPos = Math.min(...rooms.map(r => r.position));
  let maxPos = Math.max(...rooms.map(r => r.position));
  let minFloor = Math.min(...rooms.map(r => r.floor));
  let maxFloor = Math.max(...rooms.map(r => r.floor));

  let horizontal = maxPos - minPos;
  let vertical = (maxFloor - minFloor) * 2;

  return horizontal + vertical;
}

/* ---------- Booking Logic ---------- */
function bookRooms() {
  let n = Number(document.getElementById("roomCount").value);
  if (n < 1 || n > 5) {
    alert("You can book 1 to 5 rooms only");
    return;
  }

  let bestChoice = null;
  let bestTime = Infinity;

  // Try same floor
  hotel.forEach(floor => {
    let available = floor.filter(r => !r.booked);
    if (available.length >= n) {
      for (let i = 0; i <= available.length - n; i++) {
        let candidate = available.slice(i, i + n);
        let time = travelTime(candidate);
        if (time < bestTime) {
          bestTime = time;
          bestChoice = candidate;
        }
      }
    }
  });

  // If not found, try across floors
  if (!bestChoice) {
    let allAvailable = hotel.flat().filter(r => !r.booked);
    for (let i = 0; i <= allAvailable.length - n; i++) {
      let candidate = allAvailable.slice(i, i + n);
      let time = travelTime(candidate);
      if (time < bestTime) {
        bestTime = time;
        bestChoice = candidate;
      }
    }
  }

  if (!bestChoice) {
    alert("Not enough rooms available");
    return;
  }

  bestChoice.forEach(r => r.booked = true);
  renderHotel();
}

/* ---------- Random Occupancy ---------- */
function generateRandom() {
  resetHotel();
  hotel.flat().forEach(room => {
    if (Math.random() < 0.3) room.booked = true;
  });
  renderHotel();
}

/* ---------- Reset ---------- */
function resetHotel() {
  hotel.flat().forEach(room => room.booked = false);
  renderHotel();
}

/* ---------- Init ---------- */
createHotel();
