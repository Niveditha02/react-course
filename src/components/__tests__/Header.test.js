import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import appStore from "../../utils/appStore";
import Header from "../Header";
import "@testing-library/jest-dom";

jest.mock("../../utils/constants", () => ({ imageUrl: "logo.jpeg" }));

it("renders the header navigation", () => {
    render(
        <Provider store={appStore}>
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        </Provider>
    );

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
});

it("renders the header navigation", () => {
    render(
        <Provider store={appStore}>
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        </Provider>
    );

    const cartLink = screen.getByRole("link", { name: /cart/i });
    expect(cartLink).toBeInTheDocument();
});