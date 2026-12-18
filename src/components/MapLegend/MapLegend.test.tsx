import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import MapLegend from "./MapLegend";

beforeEach(() => {
  localStorage.clear();
});

// Most tests are about using the key, so start as someone who has already seen it
function renderSeenBefore() {
  localStorage.setItem("mapKeySeen", "2026-01-01T00:00:00.000Z");
  return render(<MapLegend />);
}

test("the key opens by itself on the first visit", () => {
  render(<MapLegend />);
  expect(screen.getByText("What the map shows")).toBeVisible();
});

test("once the key has been closed, it stays closed on the next visit", async () => {
  const { unmount } = render(<MapLegend />);
  await userEvent.click(screen.getByRole("button", { name: "Close key" }));
  expect(screen.queryByText("What the map shows")).not.toBeInTheDocument();
  unmount();

  render(<MapLegend />);
  expect(screen.queryByText("What the map shows")).not.toBeInTheDocument();
});

test("opening the key by itself doesn't count as having seen it", () => {
  const { unmount } = render(<MapLegend />);
  unmount();

  render(<MapLegend />);
  expect(screen.getByText("What the map shows")).toBeVisible();
});

test("the key is closed until it is opened for someone who has seen it", () => {
  renderSeenBefore();
  expect(screen.getByRole("button", { name: "Key" })).toBeVisible();
  expect(screen.queryByText("What the map shows")).not.toBeInTheDocument();
});

test("opening the key explains the markers and where people are placed", async () => {
  renderSeenBefore();
  await userEvent.click(screen.getByRole("button", { name: "Key" }));

  expect(screen.getByText("What the map shows")).toBeVisible();
  expect(screen.getByText("One order member")).toBeVisible();
  expect(screen.getByText(/A group, showing how many are in it/)).toBeVisible();
  expect(screen.getByText(/A bigger group, with over 10 and more than the average/)).toBeVisible();
  expect(screen.getByText(/Colours can change as you move the map/)).toBeVisible();
  expect(screen.getByText(/never their home address/)).toBeVisible();
});

test("the example groups are described for screen readers by their colour", async () => {
  renderSeenBefore();
  await userEvent.click(screen.getByRole("button", { name: "Key" }));

  expect(screen.getByText("Blue circle with a number")).toBeInTheDocument();
  expect(screen.getByText("Red circle with a number")).toBeInTheDocument();
});

test("the key can be closed with its close button", async () => {
  render(<MapLegend />);
  await userEvent.click(screen.getByRole("button", { name: "Close key" }));
  expect(screen.queryByText("What the map shows")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Key" })).toHaveFocus();
});

test("the key can be opened and closed with the keyboard", async () => {
  renderSeenBefore();
  await userEvent.tab();
  expect(screen.getByRole("button", { name: "Key" })).toHaveFocus();

  await userEvent.keyboard("{Enter}");
  expect(screen.getByText("What the map shows")).toBeVisible();

  await userEvent.keyboard("{Escape}");
  expect(screen.queryByText("What the map shows")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Key" })).toHaveFocus();
});
