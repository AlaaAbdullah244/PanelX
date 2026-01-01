import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("user can log out and their data is removed from localStorage", async () => {
  localStorage.setItem(
    "profileData",
    JSON.stringify({
      id: 2,
      email: "user@example.com",
      password: "userpassword",
      role: "user",
    })
  );

  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("button", { name: /logout/i }));

  await waitFor(() => {
    expect(localStorage.getItem("profileData")).toBeNull();
  });
});

test("a user who is not logged in cannot access protected routes", async () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();
  });
});

test('a user with the "user" role cannot access routes reserved for "admin"', async () => {
  localStorage.setItem(
    "profileData",
    JSON.stringify({
      id: 2,
      email: "user@example.com",
      password: "userpassword",
      role: "user",
    })
  );

  render(
    <MemoryRouter initialEntries={["/products/add"]}>
      <App />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(
      screen.getByRole("heading", { name: /unauthorized/i })
    ).toBeInTheDocument();
  });
});