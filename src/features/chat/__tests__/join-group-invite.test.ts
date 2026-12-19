// The invite bar's Join and any screenless caller share joinGroupInvite, so
// these pin what accepting owes the thread and what it answers.

const mockAcceptInvite = jest.fn((_id: string) => true);
const mockAddMessage = jest.fn((_msg: { id: string; channel: string }) => true);
let mockInvite: { name: string; epoch: number } | undefined;

jest.mock("@store/group-store", () => ({
  useGroupStore: {
    getState: () => ({
      invite: () => mockInvite,
      acceptInvite: (id: string) => mockAcceptInvite(id),
    }),
  },
}));
jest.mock("@store/chat-store", () => ({
  useChatStore: {
    getState: () => ({
      addMessage: (msg: { id: string; channel: string }) => mockAddMessage(msg),
    }),
  },
}));

import { joinGroupInvite } from "../join-group-invite";

beforeEach(() => {
  mockAcceptInvite.mockClear();
  mockAcceptInvite.mockImplementation(() => true);
  mockAddMessage.mockClear();
  mockInvite = { name: "trip", epoch: 3 };
});

describe("joinGroupInvite", () => {
  it("accepts the invite and adds the join row under the group's epoch", () => {
    expect(joinGroupInvite("group:00ff")).toBe(true);
    expect(mockAcceptInvite).toHaveBeenCalledWith("00ff");
    expect(mockAddMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "sys-group-join-00ff-3",
        channel: "group:00ff",
        isSystem: true,
      }),
    );
  });

  it("answers false and adds nothing when there is no invite", () => {
    mockInvite = undefined;
    expect(joinGroupInvite("group:00ff")).toBe(false);
    expect(mockAcceptInvite).not.toHaveBeenCalled();
    expect(mockAddMessage).not.toHaveBeenCalled();
  });

  it("answers false and adds nothing when the store refuses the invite", () => {
    mockAcceptInvite.mockImplementation(() => false);
    expect(joinGroupInvite("group:00ff")).toBe(false);
    expect(mockAddMessage).not.toHaveBeenCalled();
  });
});
