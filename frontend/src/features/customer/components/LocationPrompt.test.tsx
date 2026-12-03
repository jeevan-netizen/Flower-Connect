import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { LocationPrompt } from "@/features/customer/components/LocationPrompt";
import { useLocationStore } from "@/features/location/stores/location-store";
import { renderWithProviders } from "@/test/render";

describe("LocationPrompt", () => {
  beforeEach(() => {
    sessionStorage.clear();
    useLocationStore.setState({ selected: null });
  });

  it("directs a customer to the saved location in Profile", () => {
    renderWithProviders(<LocationPrompt />);

    expect(
      screen.getByRole("heading", { name: "Choose your delivery area" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /choose location in profile/i })).toHaveAttribute("href", "/login");
  });

  it("does not offer a location picker", () => {
    renderWithProviders(<LocationPrompt />);
    expect(screen.queryByLabelText("Delivery location")).not.toBeInTheDocument();
  });

  it("keeps the selected area out of a picker on browse prompts", () => {
    useLocationStore.setState({
      selected: {
        id: 3,
        city: "Bengaluru",
        area: "Indiranagar",
        pincode: "560038",
        latitude: 12.97,
        longitude: 77.64,
      },
    });

    renderWithProviders(<LocationPrompt />);

    expect(screen.queryByLabelText("Delivery location")).not.toBeInTheDocument();
  });

  it("accepts a custom heading", () => {
    renderWithProviders(<LocationPrompt title="Where should we deliver?" />);

    expect(
      screen.getByRole("heading", { name: "Where should we deliver?" }),
    ).toBeInTheDocument();
  });
});
