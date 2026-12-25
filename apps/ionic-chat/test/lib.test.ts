import { describe, expect, it } from "vitest";
import { CHATS } from "../src/data";
import { avatarColor, filterChats, initials, sortChats, totalUnread } from "../src/lib";

describe("sortChats", () => {
  it("puts pinned chats first, then the most recent", () => {
    const ids = sortChats(CHATS).map((c) => c.id);
    expect(ids.slice(0, 2)).toEqual(["design-team", "ashok"]);
    expect(ids[2]).toBe("meera");
    expect(ids.at(-1)).toBe("rahul");
  });

  it("does not mutate the input", () => {
    const copy = [...CHATS];
    sortChats(CHATS);
    expect(CHATS).toEqual(copy);
  });
});

describe("filterChats", () => {
  it("Unread keeps only chats with unread messages", () => {
    const rows = filterChats(CHATS, "unread", "");
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((c) => c.unread > 0)).toBe(true);
  });

  it("Groups and Favourites filter by their flags", () => {
    expect(filterChats(CHATS, "groups", "").every((c) => c.group)).toBe(true);
    expect(filterChats(CHATS, "favourites", "").map((c) => c.id).sort()).toEqual(["family", "meera"]);
  });

  it("search matches the name or the last message, ignoring case", () => {
    expect(filterChats(CHATS, "all", "MEERA").map((c) => c.id)).toEqual(["meera"]);
    expect(filterChats(CHATS, "all", "cricket").map((c) => c.id)).toEqual(["rahul"]);
    expect(filterChats(CHATS, "all", "zzz-no-match")).toEqual([]);
  });
});

describe("helpers", () => {
  it("totalUnread sums unread counts", () => {
    expect(totalUnread(CHATS)).toBe(CHATS.reduce((n, c) => n + c.unread, 0));
  });

  it("initials follows the iOS DSAvatar rule", () => {
    expect(initials("Meera Krishnan")).toBe("MK");
    expect(initials("  ")).toBe("?");
  });

  it("avatarColor is stable per name", () => {
    expect(avatarColor("Ashok")).toBe(avatarColor("Ashok"));
    expect(avatarColor("Ashok")).toMatch(/^#[0-9A-F]{6}$/);
  });
});
