import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders the portfolio navigation and hero", () => {
  render(<App />);

  expect(
    screen.getByRole("navigation", { name: /main navigation/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Home", exact: true })
  ).toHaveAttribute("aria-current", "location");
  expect(
    screen.getByRole("heading", { name: /digital products/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /explore my work/i })
  ).toHaveAttribute("href", "#projects");
  expect(
    screen.getByRole("heading", { name: /experience/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /a few things i've helped build/i })
  ).toBeInTheDocument();
});

test("opens and closes the mobile navigation after selecting a section", () => {
  render(<App />);

  userEvent.click(screen.getByRole("button", { name: /open navigation/i }));
  expect(
    screen.getByRole("button", { name: /close navigation/i })
  ).toHaveAttribute("aria-expanded", "true");

  userEvent.click(screen.getByRole("link", { name: "About", exact: true }));
  expect(
    screen.getByRole("button", { name: /open navigation/i })
  ).toHaveAttribute("aria-expanded", "false");
  expect(
    screen.getByRole("link", { name: "About", exact: true })
  ).toHaveAttribute("aria-current", "location");
});

test("filters the project list by category", () => {
  render(<App />);

  const projectSection = screen.getByRole("region", {
    name: /a few things i've helped build/i,
  });
  userEvent.click(screen.getByRole("button", { name: "Experiments" }));

  expect(
    screen.getByRole("button", { name: "Experiments" })
  ).toHaveAttribute("aria-pressed", "true");
  expect(projectSection.querySelectorAll("article")).toHaveLength(2);
  expect(projectSection).toHaveTextContent("2 projects");
  expect(projectSection).toHaveTextContent("Huralya");
  expect(projectSection).not.toHaveTextContent("Product Manager");
});
