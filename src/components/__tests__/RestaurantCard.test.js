import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import RestaurantCard, { withPromotedLabel } from "../RestaurantCard";
import restaurantCardMockData from "../mock/restaurantCardMockData";

jest.mock("../../utils/constants", () => ({
    CDN_URL: "https://cdn.example/",
}));

describe("RestaurantCard", () => {
    it("renders restaurant details from the resData prop", () => {
        render(
            <MemoryRouter>
                <RestaurantCard resData={restaurantCardMockData} />
            </MemoryRouter>
        );

        expect(screen.getByRole("heading", { name: "Pizza Place" })).toBeInTheDocument();
        expect(screen.getByText("Italian , Pizza")).toBeInTheDocument();
        expect(screen.getByText("4.5")).toBeInTheDocument();
        expect(screen.getByText("$20 for two")).toBeInTheDocument();
        expect(screen.getByText("30 minutes")).toBeInTheDocument();

        const image = screen.getByRole("img", { name: "Pizza Place" });
        expect(image).toHaveAttribute("src", "https://cdn.example/pizza.jpg");

        expect(screen.getByRole("link")).toHaveAttribute("href", "/restaurant/123");
    });

    it("shows the promoted label for promoted restaurant data", () => {
        const RestaurantCardWithPromotedLabel = withPromotedLabel(RestaurantCard);

        render(
            <MemoryRouter>
                <RestaurantCardWithPromotedLabel resData={restaurantCardMockData} />
            </MemoryRouter>
        );

        expect(screen.getByText("Promoted")).toBeInTheDocument();
    });
});