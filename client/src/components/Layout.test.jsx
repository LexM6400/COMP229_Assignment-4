
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "./Layout";

afterEach(() => {
  cleanup();
});

describe("Portfolio Layout", () => {
  it("displays the portfolio heading", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    expect(screen.getByText("My Portfolio")).toBeTruthy();
  });

  it("displays the navigation links", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "About" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Education" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Project" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Contact" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Counter" })).toBeTruthy();
  });
});
