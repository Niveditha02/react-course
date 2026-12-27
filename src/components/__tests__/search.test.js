import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Body from "../Body";

jest.mock("../../utils/constants", () => ({
    CDN_URL: "https://cdn.example/",
}));

it("filters restaurant cards by the search text", () => {
    render(
        <MemoryRouter>
            <Body />
        </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Wendy's Burgers" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "McDonald's" })).toBeInTheDocument();

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "wendy" } });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(screen.getByRole("heading", { name: "Wendy's Burgers" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "McDonald's" })).not.toBeInTheDocument();
});
