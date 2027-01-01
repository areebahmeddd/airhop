import { fireEvent, render, screen } from "@testing-library/react-native";
import ReactionChips from "../reaction-chips";

const at = (timestamp: number) => ({ nativeEvent: { timestamp } });

async function setup() {
  const onToggle = jest.fn();
  await render(
    <ReactionChips
      reactions={[
        { emoji: "❤️", count: 1, includesCurrentUser: true },
        { emoji: "👍", count: 1, includesCurrentUser: false },
      ]}
      isMine={false}
      onToggle={onToggle}
    />,
  );
  return onToggle;
}

describe("ReactionChips", () => {
  it("toggles once for a double tap, whichever chip the second one hits", async () => {
    const onToggle = await setup();
    await fireEvent.press(screen.getByText("❤️"), at(1_000));
    await fireEvent.press(screen.getByText("👍"), at(1_150));
    expect(onToggle.mock.calls).toEqual([["❤️"]]);
  });

  it("toggles each time for separate taps", async () => {
    const onToggle = await setup();
    await fireEvent.press(screen.getByText("❤️"), at(1_000));
    await fireEvent.press(screen.getByText("❤️"), at(2_000));
    expect(onToggle).toHaveBeenCalledTimes(2);
  });
});
