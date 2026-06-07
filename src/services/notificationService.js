const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

// Paste your bearer token below
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJjYWlzaGl0aGFAZ21haWwuY29tIiwiZXhwIjoxNzgwODE2OTgyLCJpYXQiOjE3ODA4MTYwODIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIxZTdiODFiYy02ZmE2LTQ5YzItOGNmYi0zMjYwYzU4M2IzMjciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJjaGFra2EgYWlzaGl0aGEiLCJzdWIiOiJiMmNiNzhiZS03OGUxLTRjMGUtOWQ5OS1mOTNkZjlhMWQzZmQifSwiZW1haWwiOiJjYWlzaGl0aGFAZ21haWwuY29tIiwibmFtZSI6ImNoYWtrYSBhaXNoaXRoYSIsInJvbGxObyI6IjIwMjMwMDQ2MzEiLCJhY2Nlc3NDb2RlIjoid2dLdGdaIiwiY2xpZW50SUQiOiJiMmNiNzhiZS03OGUxLTRjMGUtOWQ5OS1mOTNkZjlhMWQzZmQiLCJjbGllbnRTZWNyZXQiOiJWR3lQcll3Wk14Z2pQd0hoIn0.DRw_315P7VTQ63Z_IF5IFuJd6xy0pNwiB1oDaq6oo_4";
export async function fetchNotifications() {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    }
  });

  const data = await response.json();
  return data.notifications || [];
}