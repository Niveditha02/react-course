import {render, screen} from "@testing-library/react"
import Contact from "../contact"
import "@testing-library/jest-dom";

// describe is block where we can have multiple testcases inside it
describe("contact us page test case", ()=>{

test("should load contact us component", ()=>{
    render(<Contact/>);
    // screen is object from react testing library
    const heading = screen.getByRole("heading");

    // Assertion
    expect(heading).toBeInTheDocument();

});

test("should load button inside contact component", ()=>{
    render(<Contact/>);
    // screen is object from react testing library
    // const button = screen.getByRole("button");
    const button = screen.getByText("Submit");

    // Assertion
    expect(button).toBeInTheDocument();

});

test("should load button inside contact component", ()=>{
    render(<Contact/>);
    // screen is object from react testing library
    // const button = screen.getByRole("button");
    const input = screen.getByPlaceholderText("name");

    // Assertion
    expect(input).toBeInTheDocument();
})

});