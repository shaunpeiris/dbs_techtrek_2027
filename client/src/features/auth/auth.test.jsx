import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";

import { httpClient } from "../../api/httpClient";
import { routes } from "../../app/routes";
import { AuthProvider } from "./AuthContext";

// Stands in for the real server
const server = vi.fn();
httpClient.defaults.adapter = server;

const unauthorized = (message) => ({
  response: { status: 401, data: { success: false, data: null, error: { message, details: [] } } },
});

beforeEach(() => {
  server.mockReset();
  sessionStorage.clear();
});

function openPage(path) {
  render(
    <AuthProvider>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </AuthProvider>,
  );
}

function submitLogin(email, password) {
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: password } });
  fireEvent.submit(screen.getByLabelText("Email").closest("form"));
}

test("empty login form shows errors and does not call the server", () => {
  openPage("/login");
  submitLogin("", "");

  expect(screen.getByText("Enter a valid email address")).toBeTruthy();
  expect(screen.getByText("Enter your password")).toBeTruthy();
  expect(server).not.toHaveBeenCalled();
});

test("wrong password shows the message from the server", async () => {
  server.mockRejectedValue(unauthorized("Invalid email or password."));
  openPage("/login");
  submitLogin("demo@techtrek.dev", "wrong-password");

  expect((await screen.findByRole("alert")).textContent).toBe("Invalid email or password.");
});

test("expired login sends the user to the login page", async () => {
  sessionStorage.setItem("authToken", "expired-token");
  server.mockRejectedValue(unauthorized("Please log in to continue."));
  openPage("/accounts");

  expect(await screen.findByRole("heading", { name: "Log in" })).toBeTruthy();
  expect(server.mock.calls[0][0].headers.Authorization).toBe("Bearer expired-token");
  expect(sessionStorage.getItem("authToken")).toBeNull();
});
