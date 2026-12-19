// The one Modal every screen uses: it stands down under the app lock and
// trades a slide for a fade when the OS asks for reduced motion.

import { render } from "@testing-library/react-native";
import { AccessibilityInfo } from "react-native";
import AppModal from "../app-modal";

const mockModalProps: { animationType?: string }[] = [];
jest.mock("react-native", () => {
  const actual =
    jest.requireActual<typeof import("react-native")>("react-native");
  // Over the real module rather than a copy of it: its exports are lazy
  // getters, and reading them all would load every native component.
  return Object.defineProperty(Object.create(actual) as object, "Modal", {
    value: (props: { animationType?: string }) => {
      mockModalProps.push(props);
      return null;
    },
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  mockModalProps.length = 0;
});

async function animationWith(reduced: boolean): Promise<string | undefined> {
  jest
    .spyOn(AccessibilityInfo, "isReduceMotionEnabled")
    .mockResolvedValue(reduced);
  await render(<AppModal visible animationType="slide" />);
  return mockModalProps.at(-1)?.animationType;
}

it("slides as asked when motion is allowed", async () => {
  expect(await animationWith(false)).toBe("slide");
});

it("fades instead of sliding under reduce motion", async () => {
  expect(await animationWith(true)).toBe("fade");
});

it("fades from the first render once the setting is known", async () => {
  expect(await animationWith(true)).toBe("fade");
  mockModalProps.length = 0;
  await render(<AppModal visible animationType="slide" />);
  expect(mockModalProps[0]?.animationType).toBe("fade");
});
