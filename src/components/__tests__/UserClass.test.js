import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserClass from "../UserClass";
import githubUserMockData from "../mock/githubUserMockData";

const originalFetch = global.fetch;

afterEach(() => {
    if (originalFetch) {
        global.fetch = originalFetch;
    } else {
        delete global.fetch;
    }
});

it("renders the user profile returned by fetch", async () => {
    const json = jest.fn().mockResolvedValue(githubUserMockData);
    const fetchMock = jest.fn().mockResolvedValue({ json });
    global.fetch = fetchMock;

    render(<UserClass />);

    expect(
        await screen.findByRole("heading", { name: `Name: ${githubUserMockData.name}` })
    ).toBeInTheDocument();
    expect(
        screen.getByRole("heading", { name: `Location: ${githubUserMockData.location}` })
    ).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("https://api.github.com/users/niveditha02");
});
