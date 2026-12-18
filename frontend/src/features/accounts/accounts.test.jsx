import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { httpClient } from "../../api/httpClient";
import { AccountsPage } from "./AccountsPage";

vi.mock("../../api/httpClient", () => ({ httpClient: { get: vi.fn(), post: vi.fn() } }));

const savings = { id: 1, name: "Holiday fund", type: "savings", balance: "1250.50" };

beforeEach(() => vi.resetAllMocks());

test("shows each account with its type and balance", async () => {
  httpClient.get.mockResolvedValue([savings]);
  render(<AccountsPage />);

  expect(await screen.findByText("Holiday fund")).toBeTruthy();
  expect(screen.getByText("Savings")).toBeTruthy();
  expect(screen.getByText("$1,250.50")).toBeTruthy();
});

test("shows a message when there are no accounts", async () => {
  httpClient.get.mockResolvedValue([]);
  render(<AccountsPage />);

  expect(await screen.findByText(/No accounts yet/)).toBeTruthy();
});

test("shows an error when accounts cannot be loaded", async () => {
  httpClient.get.mockRejectedValue(new Error("Cannot reach the server."));
  render(<AccountsPage />);

  expect((await screen.findByRole("alert")).textContent).toBe("Cannot reach the server.");
});

test("adding an account saves it and refreshes the list", async () => {
  httpClient.get.mockResolvedValueOnce([]).mockResolvedValueOnce([savings]);
  httpClient.post.mockResolvedValue(savings);
  render(<AccountsPage />);

  fireEvent.click(screen.getByRole("button", { name: "Add account" }));
  fireEvent.change(screen.getByLabelText("Account name"), { target: { value: "Holiday fund" } });
  fireEvent.change(screen.getByLabelText("Balance (SGD)"), { target: { value: "1250.50" } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));

  expect(await screen.findByText("Holiday fund")).toBeTruthy();
  expect(httpClient.post).toHaveBeenCalledWith("/accounts", {
    name: "Holiday fund",
    type: "savings",
    balance: "1250.50",
  });
});
