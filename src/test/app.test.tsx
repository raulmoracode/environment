import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "@/App";

afterEach(cleanup);

describe("App", () => {
  it("renders the ecosystem showcase heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "The raulmoracode ecosystem",
      }),
    ).toBeDefined();
  });

  it("renders one card per project with its repository link", () => {
    render(<App />);

    expect(screen.getAllByRole("article")).toHaveLength(4);

    for (const name of [
      "raulmoracode-plugins",
      "raulmoracode-skills",
      "raulmoracode-create",
      "raulmoracode-icons",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeDefined();
      expect(
        screen
          .getByRole("link", { name: `Repository for ${name}` })
          .getAttribute("href"),
      ).toBe(`https://github.com/raulmoracode/${name}`);
    }
  });

  it("links to the skills catalog over HTTPS", () => {
    render(<App />);

    const catalogLink = screen.getByRole("link", {
      name: "Catalog for raulmoracode-skills",
    });

    expect(catalogLink.getAttribute("href")).toBe(
      "https://raulmoracode.github.io/raulmoracode-skills/",
    );
  });
});
