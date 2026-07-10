import type { Metadata } from "next";
import Link from "next/link";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "Luau Snippets",
  description:
    "High-frequency Luau code templates for Roblox Studio: DataStore saving, Tween animations, raycasting, remote events, and event-driven scripting patterns. Copy and use.",
};

export default function LuauSnippetsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Luau Snippets
      </h1>

      <p className="text-secondary mb-4">
        Luau is Roblox&apos;s version of Lua 5.1 with gradual typing, better performance, and a
        richer standard library. These snippets cover patterns that show up in nearly every
        experience. Copy them, change the variable names, stop rewriting the same stuff from scratch.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        DataStore: keep player progress between sessions
      </h2>

      <p className="text-secondary mb-4">
        DataStoreService saves data so players do not lose their stuff when they disconnect. Every
        call can fail &mdash; network hiccups, Roblox throttling, you name it. Always wrap reads
        and writes in <code className="font-mono text-sm">pcall</code>. Use{" "}
        <code className="font-mono text-sm">SetAsync</code> for simple writes and{" "}
        <code className="font-mono text-sm">UpdateAsync</code> when you need to read-modify-write atomically.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("PlayerData")

local function load(player)
  local ok, data = pcall(function()
    return store:GetAsync(player.UserId)
  end)
  if not ok then
    warn("Load failed for " .. player.Name .. ":", data)
    return nil
  end
  return data
end

local function save(player, data)
  local ok, err = pcall(function()
    store:SetAsync(player.UserId, data)
  end)
  if not ok then
    warn("Save failed for " .. player.Name .. ":", err)
  end
end

game.Players.PlayerAdded:Connect(function(player)
  local data = load(player) or { coins = 0, level = 1 }
  -- attach data to player for use in other scripts
end)

game.Players.PlayerRemoving:Connect(function(player)
  save(player, { coins = 50, level = 3 })
end)`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        TweenService: animate without keyframes
      </h2>

      <p className="text-secondary mb-4">
        TweenService animates any numeric property over time. Doors, moving platforms, UI
        transitions, camera pans &mdash; it handles all of them. Much simpler than the Animation
        Editor and works on parts, GUIs, and lighting. The easing style and direction control how
        things accelerate.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`local TweenService = game:GetService("TweenService")

local function movePart(part, targetPos, duration)
  local info = TweenInfo.new(
    duration,                       -- seconds
    Enum.EasingStyle.Quad,          -- acceleration curve
    Enum.EasingDirection.Out,       -- ease out (fast start, slow end)
    0,                              -- repeat count (0 = once)
    false,                          -- reverse after finishing
    0                               -- delay before starting
  )
  local goal = { Position = targetPos }
  local tween = TweenService:Create(part, info, goal)
  tween:Play()
  return tween
end

-- Usage:
local door = workspace.Building.Door
movePart(door, door.Position + Vector3.new(0, 12, 0), 0.8)`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Raycasting: line-of-sight and ground checks
      </h2>

      <p className="text-secondary mb-4">
        Shoots a straight line and checks what it hits. Gun hit detection, enemy line-of-sight,
        finding the floor under a character, measuring distance through obstacles. Always pass a
        RaycastParams to exclude the origin object and set filter behavior explicitly.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`local origin = character.Head.Position
local direction = character.Head.CFrame.LookVector * 100

local params = RaycastParams.new()
params.FilterDescendantsInstances = { character }
params.FilterType = Enum.RaycastFilterType.Exclude

local result = workspace:Raycast(origin, direction, params)
if result then
  local hitPart = result.Instance
  local hitPos = result.Position
  local hitNormal = result.Normal
  local hitMaterial = result.Material

  print("Hit:", hitPart:GetFullName())
  print("At distance:", (origin - hitPos).Magnitude, "studs")
end`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        RemoteEvents: client-server messaging
      </h2>

      <p className="text-secondary mb-4">
        RemoteEvents are how LocalScripts talk to server Scripts and back. Client fires a request,
        server listens and responds. This is the backbone of multiplayer: shooting, buying, opening
        doors, sending chat. One rule: <strong>never trust the client</strong>. Validate every argument
        on the server.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`-- Server Script (in ServerScriptService)
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local remote = ReplicatedStorage:WaitForChild("BuyItem")

remote.OnServerEvent:Connect(function(player, itemId)
  -- Validate: does the player have enough coins?
  -- Validate: does the item exist?
  -- Validate: is itemId a number? (never trust the client)
  if typeof(itemId) ~= "number" then return end

  print(player.Name .. " wants to buy item " .. itemId)
  -- grant item, deduct coins, etc.
end)

-- Client LocalScript (in StarterPlayerScripts)
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local remote = ReplicatedStorage:WaitForChild("BuyItem")

-- Fire when the player clicks a Buy button
remote:FireServer(14)`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        ModuleScripts: share code without copy-paste
      </h2>

      <p className="text-secondary mb-4">
        ModuleScripts are Luau&apos;s version of a module. Put shared logic in one and require()
        it from any other script. Keeps your codebase organized and stops you from pasting the same
        utility functions across twenty files. A ModuleScript returns a table &mdash; everything you
        want to share goes in it.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`-- ModuleScript in ServerStorage named "MathUtils"
local MathUtils = {}

function MathUtils.clamp(value, min, max)
  return math.max(min, math.min(max, value))
end

function MathUtils.lerp(a, b, t)
  return a + (b - a) * t
end

function MathUtils.distance(a, b)
  return (a - b).Magnitude
end

return MathUtils

-- Usage from any Script:
local MathUtils = require(game.ServerStorage.MathUtils)
local speed = MathUtils.clamp(playerSpeed, 0, 100)`}
      </pre>

      <div className="border border-primary/20 bg-primary/5 rounded-lg p-4 mb-6">
        <p className="text-secondary text-sm">
          <strong className="text-primary">Production tip:</strong> Always wrap DataStore
          operations in <code className="font-mono text-sm">pcall</code>. Roblox&apos;s
          cloud infrastructure occasionally throttles or rejects requests, especially during
          high-traffic events. A single uncaught error kills the entire script. Use
          exponential backoff on retry: wait 1 second, then 2, then 4 before giving up.
        </p>
      </div>

      <p className="text-secondary mb-4">
        New to scripting? The{" "}
        <Link href="/getting-started" className="text-primary hover:underline">
          Getting Started
        </Link>{" "}
        guide walks you through your first script step by step. For plugins and shortcuts
        that speed up your coding, check{" "}
        <Link href="/studio-tips" className="text-primary hover:underline">
          Studio Tips
        </Link>.
      </p>
    </div>
  );
}
