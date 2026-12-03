import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HomePage } from "./HomePage";

/**
 * The hero transitions from a lazy 3D scene to a static inline illustration, so
 * these tests no longer drive a suspense state. What matters is the page's own
 * contract — the heading, copy, calls to action, feature row
 * and decoration — all of which render immediately and without any network
 * request for the artwork.
 */

/** Reports where the hero's search sent the visitor, query string included. */
function BrowseDestination() {
  const location = useLocation();
  return <p>Browse destination {location.search}</p>;
}

function renderHome() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowseDestination />} />
        <Route path="/vendor/register" element={<p>Florist registration destination</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("HomePage", () => {
  beforeEach(() => {
  });

  it("renders the heading, copy and calls to action with the static illustration", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: /flowers, beautifully delivered/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Local florists near you")).toBeInTheDocument();
    expect(screen.getByText(/discover independent florists/i)).toBeInTheDocument();
    expect(screen.getByTestId("botanical-hero")).toBeInTheDocument();
  });

  it("renders the city-independent browse action", () => {
    renderHome();
    expect(screen.getByRole("button", { name: "Explore Flowers" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Delivery location")).not.toBeInTheDocument();
  });

  it("navigates to browse to use the saved account city", async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getByRole("button", { name: "Explore Flowers" }));

    expect(await screen.findByText("Browse destination")).toBeInTheDocument();
    expect(screen.queryByLabelText("Delivery location")).not.toBeInTheDocument();
  });

  it("points the florist call to action at the existing vendor registration route", () => {
    renderHome();

    expect(screen.getByRole("link", { name: /become a florist/i })).toHaveAttribute(
      "href",
      "/vendor/register",
    );
    expect(screen.getByText(/open your shop in minutes/i)).toBeInTheDocument();
  });

  it("keeps the florist call to action usable while the scene is still loading", async () => {
    renderHome();

    await userEvent.click(screen.getByRole("link", { name: /become a florist/i }));

    expect(await screen.findByText("Florist registration destination")).toBeInTheDocument();
  });

  it("describes the bouquet in text for anyone who never sees the canvas", () => {
    renderHome();

    expect(screen.getByText(/hand-tied bouquet of rose, blush and gold/i)).toBeInTheDocument();
  });

  it("hides the decorative background layer from assistive technology and the pointer", () => {
    const { container } = renderHome();

    const backdrop = container.querySelector('[aria-hidden="true"].pointer-events-none');
    expect(backdrop).not.toBeNull();
    expect(backdrop?.className).toContain("absolute");
  });

  it("lists the four capabilities with no invented numbers or social proof", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: /what flowerconnect does/i }),
    ).toBeInTheDocument();
    for (const title of [
      "Local florists",
      "Same-day delivery",
      "Scheduled delivery",
      "Simple ordering",
    ]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    expect(screen.queryByText(/\d+\+?\s*(rating|review|customer|florist)/i)).not.toBeInTheDocument();
  });

  it("keeps the illustration decorative and the calls to action intact", () => {
    renderHome();

    expect(screen.getByTestId("botanical-hero")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /flowers, beautifully delivered/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /become a florist/i })).toHaveAttribute(
      "href",
      "/vendor/register",
    );
  });

  it("composes the shared press feedback and focus ring on the search button", () => {
    renderHome();

    const cta = screen.getByRole("button", { name: "Explore Flowers" });
    expect(cta.className).toContain("active:scale-press");
    expect(cta.className).toContain("motion-reduce:active:scale-100");
    expect(cta.className).toContain("focus-visible:ring-bolder-rose");
  });

  it("gives every hero control a visible focus indicator", () => {
    renderHome();

    for (const control of [
      screen.getByRole("button", { name: "Explore Flowers" }),
      screen.getByRole("link", { name: /become a florist/i }),
    ]) {
      expect(control.className).toContain("focus-visible:ring-bolder-rose");
    }
  });
});
