const bcrypt = require("bcryptjs");

const users = [
    {
      id: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
      username: "chef_gordon",
      email: "gordon@example.com",
      // Raw password: 123
      password: "$2a$10$dE2YJnzD3IGbG202sLLl3.iBdMXO091F8lHgeuxM34YTHF0HB7FUW", 
      firstName: "Gordon",
      lastName: "Ramsay",
      createdAt: "2026-01-15T08:30:00.000Z",
      updatedAt: "2026-01-15T08:30:00.000Z"
    },
    {
      id: "b1febc99-9c0b-4ef8-bb6d-7cc9bd380a22",
      username: "baker_sarah",
      email: "sarah.bakes@example.com",
      // Raw password: 123
      password: "$2a$10$1FK/EM7n0Dw8ASOY2pZoF.Nyv3oVqkEIL2kUKlcfrTsv8TkPSCxNO",
      firstName: "Sarah",
      lastName: "Jenkins",
      createdAt: "2026-02-01T14:15:22.000Z",
      updatedAt: "2026-03-10T11:05:40.000Z"
    },
    {
      id: "c2gebc99-9c0b-4ef8-bb6d-8dd9bd380a33",
      username: "marco_p",
      email: "marco@example.com",
      // Raw password: 123
      password: "$2a$10$i69JwAdLpIPvAwDFhSevOOmAfEYRRK9ueM3/0d8ACVEtt3VXwi1ZO",
      firstName: "Marco",
      lastName: "Pierre",
      createdAt: "2026-04-20T19:45:10.000Z",
      updatedAt: "2026-04-20T19:45:10.000Z"
    }
];

async function login(email, password) {
  const user = users.find((user) => user.email === email);

  if (user && await bcrypt.compare(password, user.password)) {
    // Exclude password, createdAt, and updatedAt from the returned user object
    const { password: _, createdAt, updatedAt, ...cleanUser } = user;
    return cleanUser;
  }

  return null;
}

module.exports = { login };