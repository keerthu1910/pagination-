import { useState } from "react";

export const Dashboard = () => {
  const users = [
    { id: 1, name: "Aarav Sharma", email: "aarav@example.com", role: "Admin" },
    { id: 2, name: "Diya Patel", email: "diya@example.com", role: "User" },
    { id: 3, name: "Arjun Reddy", email: "arjun@example.com", role: "User" },
    { id: 4, name: "Meera Iyer", email: "meera@example.com", role: "Manager" },
    { id: 5, name: "Kabir Singh", email: "kabir@example.com", role: "User" },
    { id: 6, name: "Ananya Verma", email: "ananya@example.com", role: "User" },
    { id: 7, name: "Rohan Das", email: "rohan@example.com", role: "Admin" },
    { id: 8, name: "Sneha Kapoor", email: "sneha@example.com", role: "User" },
    { id: 9, name: "Vikram Nair", email: "vikram@example.com", role: "User" },
    {
      id: 10,
      name: "Ishita Rao",
      email: "ishita@example.com",
      role: "Manager",
    },
    { id: 11, name: "Aditya Menon", email: "aditya@example.com", role: "User" },
    {
      id: 12,
      name: "Pooja Krishnan",
      email: "pooja@example.com",
      role: "User",
    },
    { id: 13, name: "Rahul Jain", email: "rahul@example.com", role: "User" },
    { id: 14, name: "Neha Sinha", email: "neha@example.com", role: "Admin" },
    {
      id: 15,
      name: "Karthik Subramani",
      email: "karthik@example.com",
      role: "User",
    },
    { id: 16, name: "Tanvi Shah", email: "tanvi@example.com", role: "User" },
    {
      id: 17,
      name: "Manish Gupta",
      email: "manish@example.com",
      role: "Manager",
    },
    { id: 18, name: "Priya Nair", email: "priya@example.com", role: "User" },
    {
      id: 19,
      name: "Siddharth Rao",
      email: "siddharth@example.com",
      role: "User",
    },
    {
      id: 20,
      name: "Lakshmi Narayan",
      email: "lakshmi@example.com",
      role: "User",
    },
    { id: 21, name: "Yash Malhotra", email: "yash@example.com", role: "Admin" },
    { id: 22, name: "Anjali Desai", email: "anjali@example.com", role: "User" },
    { id: 23, name: "Naveen Kumar", email: "naveen@example.com", role: "User" },
    {
      id: 24,
      name: "Divya Menon",
      email: "divya@example.com",
      role: "Manager",
    },
    { id: 25, name: "Harsh Vardhan", email: "harsh@example.com", role: "User" },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5;
  const totalPages = Math.ceil(users.length / limit);
  const pagenos = Array.from({ length: totalPages }, (_, index) => index + 1);

  const startIndex = (currentPage - 1) * limit;
  const endIndex = startIndex + limit;

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Paginated userdata display</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {users.slice(startIndex, endIndex).map((item) => (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "5px",
              borderRadius: "5px",
              backgroundColor: "gainsboro",
              margin: "3px",
              width: "300px",
            }}
            key={item.id}
          >
            <p>{item.name}</p>
            <p>{item.email}</p>
            <p>{item.role}</p>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {currentPage === 1 ? (
          <></>
        ) : (
          <button
            style={{
              padding: "10px",
              borderRadius: "3px",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "purple",
              color: "white",
            }}
            onClick={() => {
              currentPage === 1
                ? setCurrentPage(1)
                : setCurrentPage(currentPage - 1);
            }}
          >
            Previous
          </button>
        )}
        {pagenos.map((item) => (
          <div
            style={{
              margin: "5px",
              height: "20px",
              width: "20px",
              padding: "5px",
              borderRadius: "3px",
              backgroundColor: currentPage === item ? "red" : "gainsboro",
              color: currentPage === item ? "white" : "black",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            key={item}
            onClick={() => setCurrentPage(item)}
          >
            {item}
          </div>
        ))}
        {currentPage === totalPages ? (
          <></>
        ) : (
          <button
            style={{
              padding: "10px",
              borderRadius: "3px",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "purple",
              color: "white",
            }}
            onClick={() => {
              currentPage === totalPages
                ? setCurrentPage(totalPages)
                : setCurrentPage(currentPage + 1);
            }}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};
