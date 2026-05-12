const state = {
  page: readPageFromHash(),
  gameFilter: "All",
  gameSearch: "",
  leaderboardFilter: "all",
  sessionFilter: "upcoming",
  chatChannel: "general",
  assistantMessages: [],
  sessionModalOpen: false,
};

const games = [
  {
    id: "g1",
    title: "Rocket Rivals",
    genre: "Racing",
    platform: ["PC", "Console"],
    players: "Up to 8 players",
    description: "Fast team racing with drift boosts, tight corners, and tournament-ready maps.",
    emoji: "RR",
    cover:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g2",
    title: "Castle Clash",
    genre: "Strategy",
    platform: ["PC"],
    players: "Up to 6 players",
    description: "Build, defend, and outsmart rival squads across arena-style strategy matches.",
    emoji: "CC",
    cover:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g3",
    title: "Skyline Showdown",
    genre: "Battle Royale",
    platform: ["PC", "Mobile"],
    players: "Up to 60 players",
    description: "Drop in, loot fast, and survive shrinking maps with your squad.",
    emoji: "SS",
    cover:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g4",
    title: "Goalstorm",
    genre: "Sports",
    platform: ["Console", "PC"],
    players: "Up to 10 players",
    description: "Arcade soccer, trick shots, and weekly skill-ladder challenges.",
    emoji: "GS",
    cover:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g5",
    title: "Shadow Raid",
    genre: "FPS",
    platform: ["PC"],
    players: "Up to 5 players",
    description: "Objective-based tactical shooter with scrims, ranks, and replay review.",
    emoji: "SR",
    cover:
      "https://images.unsplash.com/photo-1548686304-89d188a80029?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g6",
    title: "Legends Lane",
    genre: "MOBA",
    platform: ["PC"],
    players: "5v5",
    description: "Lane battles, hero drafts, and coordinated team fights for serious climbers.",
    emoji: "LL",
    cover:
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80",
  },
];

const sessions = [
  {
    id: "s1",
    gameTitle: "Rocket Rivals",
    hostName: "Ava",
    scheduled: "April 14, 2026 · 4:00 PM",
    players: 5,
    maxPlayers: 8,
    status: "Upcoming",
    notes: "Warm-up laps first, tournament bracket after.",
    joined: false,
  },
  {
    id: "s2",
    gameTitle: "Shadow Raid",
    hostName: "Miles",
    scheduled: "April 15, 2026 · 6:30 PM",
    players: 4,
    maxPlayers: 5,
    status: "Live",
    notes: "Scrim night with ranked callouts and map review.",
    joined: true,
  },
  {
    id: "s3",
    gameTitle: "Goalstorm",
    hostName: "Jade",
    scheduled: "April 16, 2026 · 3:15 PM",
    players: 8,
    maxPlayers: 10,
    status: "Upcoming",
    notes: "Arcade cup with custom rules and highlight clips.",
    joined: false,
  },
  {
    id: "s4",
    gameTitle: "Castle Clash",
    hostName: "Theo",
    scheduled: "April 18, 2026 · 2:00 PM",
    players: 6,
    maxPlayers: 6,
    status: "Completed",
    notes: "Strategy lab replay session.",
    joined: true,
  },
  {
    id: "s5",
    gameTitle: "Legends Lane",
    hostName: "Nia",
    scheduled: "April 19, 2026 · 5:45 PM",
    players: 7,
    maxPlayers: 10,
    status: "Upcoming",
    notes: "Role queue and team comp practice.",
    joined: false,
  },
];

const scores = [
  { name: "Ava", email: "ava@arenahub.gg", game: "Rocket Rivals", points: 2860, wins: 19, losses: 4, draws: 2 },
  { name: "Miles", email: "miles@arenahub.gg", game: "Shadow Raid", points: 2755, wins: 18, losses: 5, draws: 0 },
  { name: "Jade", email: "jade@arenahub.gg", game: "Goalstorm", points: 2630, wins: 16, losses: 6, draws: 3 },
  { name: "Theo", email: "theo@arenahub.gg", game: "Castle Clash", points: 2410, wins: 15, losses: 8, draws: 1 },
  { name: "Nia", email: "nia@arenahub.gg", game: "Legends Lane", points: 2325, wins: 14, losses: 9, draws: 2 },
  { name: "Noah", email: "noah@arenahub.gg", game: "Skyline Showdown", points: 2195, wins: 13, losses: 10, draws: 1 },
  { name: "Sage", email: "sage@arenahub.gg", game: "Shadow Raid", points: 2050, wins: 11, losses: 11, draws: 0 },
  { name: "Liam", email: "liam@arenahub.gg", game: "Rocket Rivals", points: 1940, wins: 10, losses: 12, draws: 2 },
];

const channels = [
  {
    id: "general",
    label: "#general",
    description: "Welcome to #general!",
    locked: false,
    messages: [
      { sender: "Ava", time: "3:12 PM", text: "New Rocket Rivals bracket is live. Who wants in?" },
      { sender: "Miles", time: "3:15 PM", text: "I’m down. Can we run qualifiers before the full session?" },
      { sender: "You", time: "3:18 PM", text: "Yes please. I want one practice round first.", own: true },
    ],
  },
  {
    id: "sessions",
    label: "#sessions",
    description: "Welcome to #sessions!",
    locked: false,
    messages: [
      { sender: "Jade", time: "1:02 PM", text: "Goalstorm is almost full. Two spots left." },
      { sender: "Theo", time: "1:08 PM", text: "Castle Clash replay review has been moved to Saturday." },
    ],
  },
  {
    id: "clips",
    label: "#clips",
    description: "Welcome to #clips!",
    locked: true,
    messages: [
      { sender: "System", time: "12:00 PM", text: "Only admins can send messages in this chat." },
    ],
  },
];

const assistantSuggestions = [
  {
    title: "Build me a weekly plan",
    prompt: "Create a weekly gaming and homework balance plan for a 7th grader who plays Rocket Rivals and Shadow Raid.",
  },
  {
    title: "Explain leaderboard strategy",
    prompt: "How can I climb the ArenaHub leaderboard faster without burning out?",
  },
  {
    title: "Homework helper",
    prompt: "Give me a simple explanation of the American Revolution for 6th-8th grade.",
  },
];

const app = document.querySelector("#app");

window.addEventListener("hashchange", () => {
  state.page = readPageFromHash();
  render();
});

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    state.page = nav.dataset.page;
    location.hash = state.page;
    return;
  }

  const filterButton = event.target.closest("[data-session-filter]");
  if (filterButton) {
    state.sessionFilter = filterButton.dataset.sessionFilter;
    render();
    return;
  }

  const leaderboardButton = event.target.closest("[data-score-filter]");
  if (leaderboardButton) {
    state.leaderboardFilter = leaderboardButton.dataset.scoreFilter;
    render();
    return;
  }

  const channelButton = event.target.closest("[data-channel]");
  if (channelButton) {
    state.chatChannel = channelButton.dataset.channel;
    render();
    return;
  }

  const assistantPrompt = event.target.closest("[data-assistant-prompt]");
  if (assistantPrompt) {
    submitAssistantPrompt(assistantPrompt.dataset.assistantPrompt);
    return;
  }

  const sessionButton = event.target.closest("[data-open-session-modal]");
  if (sessionButton) {
    state.sessionModalOpen = true;
    render();
    return;
  }

  const modalClose = event.target.closest("[data-close-modal]");
  if (modalClose || event.target.classList.contains("modal-backdrop")) {
    state.sessionModalOpen = false;
    render();
    return;
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-game-search]")) {
    state.gameSearch = event.target.value;
    render();
  }

  if (event.target.matches("[data-game-filter]")) {
    state.gameFilter = event.target.value;
    render();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.matches("[data-session-form]")) {
    event.preventDefault();
    state.sessionModalOpen = false;
    render();
    return;
  }

  if (event.target.matches("[data-chat-form]")) {
    event.preventDefault();
    const input = event.target.querySelector("input");
    const text = input.value.trim();
    if (!text) return;
    const channel = channels.find((item) => item.id === state.chatChannel);
    channel.messages.push({ sender: "You", time: "Now", text, own: true });
    input.value = "";
    render();
    return;
  }

  if (event.target.matches("[data-assistant-form]")) {
    event.preventDefault();
    const input = event.target.querySelector("input");
    const text = input.value.trim();
    if (!text) return;
    submitAssistantPrompt(text);
    input.value = "";
  }
});

render();

function readPageFromHash() {
  const page = window.location.hash.replace("#", "").trim();
  const allowed = ["home", "games", "sessions", "leaderboard", "school-chat", "ai-assistant"];
  return allowed.includes(page) ? page : "home";
}

function render() {
  app.innerHTML = `
    <header class="site-header">
      <div class="shell">
        <a href="#home" class="brand" data-page="home">
          <img src="./assets/logo.png" alt="ArenaHub logo" />
          <div class="brand-copy">
            <small>Your Squad's Gaming Hub</small>
            <span>ArenaHub</span>
          </div>
        </a>
        <nav class="nav-row">
          ${navLink("home", "Home")}
          ${navLink("games", "Games")}
          ${navLink("sessions", "Sessions")}
          ${navLink("leaderboard", "Leaderboard")}
          ${navLink("school-chat", "School Chat")}
          ${navLink("ai-assistant", "AI Assistant")}
          <button class="nav-cta" data-page="sessions">Find a Session</button>
        </nav>
      </div>
    </header>
    <main class="page shell" id="page-root">${renderPage()}</main>
    ${state.sessionModalOpen ? renderSessionModal() : ""}
    <footer class="footer shell">
      Recreated from your live ArenaHub site as a clean GitHub-ready static project.
    </footer>
  `;
}

function renderPage() {
  switch (state.page) {
    case "games":
      return renderGamesPage();
    case "sessions":
      return renderSessionsPage();
    case "leaderboard":
      return renderLeaderboardPage();
    case "school-chat":
      return renderChatPage();
    case "ai-assistant":
      return renderAssistantPage();
    default:
      return renderHomePage();
  }
}

function renderHomePage() {
  const upcoming = sessions.filter((item) => item.status !== "Completed").slice(0, 3);
  const topPlayers = topLeaderboardPlayers().slice(0, 5);

  return `
    <section class="hero">
      <div class="hero-wrap shell">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span>Your Squad's Gaming Hub</span>
        </div>
        <div>
          <h1>Play Together.<br /><span class="accent-line">Win Together.</span></h1>
          <p>Track your games, schedule sessions with friends, and climb the leaderboard. Your ultimate gaming companion.</p>
        </div>
        <div class="hero-actions">
          <button class="primary-button" data-page="sessions">Find a Session</button>
          <button class="ghost-button" data-page="games">Browse Games</button>
        </div>
        <div class="stat-grid">
          ${statCard("18", "Games")}
          ${statCard("42", "Sessions")}
          ${statCard("1.9K", "Scores")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-heading">
        <div>
          <h2>Upcoming Sessions</h2>
          <p>Jump into the action</p>
        </div>
        <div class="section-actions">
          <button class="ghost-button" data-page="sessions">View All</button>
        </div>
      </div>
      <div class="session-grid">
        ${upcoming.map(renderSessionCard).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-heading">
        <div>
          <h2>Top Players</h2>
          <p>Hall of fame</p>
        </div>
        <div class="section-actions">
          <button class="ghost-button" data-page="leaderboard">Full Leaderboard</button>
        </div>
      </div>
      <div class="leaderboard-grid">
        ${topPlayers
          .map(
            (player, index) => `
              <article class="leader-card">
                <div class="tiny-row">
                  <span class="rank ${rankClass(index)}">#${index + 1}</span>
                  <span class="tag ${index === 0 ? "gold" : index === 1 ? "secondary" : ""}">${player.game}</span>
                </div>
                <h3>${player.name}</h3>
                <p class="muted">${player.email}</p>
                <div class="metric-list">
                  <div class="metric"><span>Score</span><strong>${player.points.toLocaleString()}</strong></div>
                  <div class="metric"><span>Record</span><span>${player.wins}W · ${player.losses}L · ${player.draws}D</span></div>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderGamesPage() {
  const genres = ["All", ...new Set(games.map((game) => game.genre))];
  const filteredGames = games.filter((game) => {
    const matchesGenre = state.gameFilter === "All" || game.genre === state.gameFilter;
    const matchesSearch =
      !state.gameSearch ||
      game.title.toLowerCase().includes(state.gameSearch.toLowerCase()) ||
      game.description.toLowerCase().includes(state.gameSearch.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return `
    <section class="section">
      <div class="page-header">
        <div>
          <h2>Games</h2>
          <p>Browse and add games to your collection</p>
        </div>
        <button class="primary-button" data-open-session-modal>Add Game Moodboard</button>
      </div>
      <div class="search-row">
        <input class="input" placeholder="Search games..." value="${escapeHtml(state.gameSearch)}" data-game-search />
        <select class="select" data-game-filter>
          ${genres
            .map(
              (genre) =>
                `<option value="${genre}" ${genre === state.gameFilter ? "selected" : ""}>${genre}</option>`,
            )
            .join("")}
        </select>
      </div>
      <div class="card-grid">
        ${
          filteredGames.length
            ? filteredGames.map(renderGameCard).join("")
            : `<div class="surface-card"><h3>No games found</h3><p class="muted">Try changing your filters or search term.</p></div>`
        }
      </div>
    </section>
  `;
}

function renderSessionsPage() {
  const visibleSessions = sessions.filter((session) => {
    if (state.sessionFilter === "my") return session.joined;
    if (state.sessionFilter === "completed") return session.status === "Completed";
    return session.status !== "Completed";
  });

  return `
    <section class="section">
      <div class="page-header">
        <div>
          <h2>Sessions</h2>
          <p>Schedule & join gaming sessions with friends</p>
        </div>
        <button class="primary-button" data-open-session-modal>Create Session</button>
      </div>
      <div class="filters">
        ${sessionFilterButton("upcoming", "Upcoming")}
        ${sessionFilterButton("my", "My Sessions")}
        ${sessionFilterButton("completed", "Completed")}
      </div>
      <div class="session-grid">
        ${
          visibleSessions.length
            ? visibleSessions.map(renderSessionCard).join("")
            : `<div class="surface-card"><h3>No sessions found</h3><p class="muted">Create one to get started.</p></div>`
        }
      </div>
    </section>
  `;
}

function renderLeaderboardPage() {
  const gamesFilter = ["all", ...new Set(scores.map((score) => score.game))];
  const filteredScores =
    state.leaderboardFilter === "all"
      ? scores
      : scores.filter((score) => score.game === state.leaderboardFilter);

  return `
    <section class="section">
      <div class="page-header">
        <div>
          <h2>Leaderboard</h2>
          <p>Track your gaming glory</p>
        </div>
      </div>
      <div class="filters">
        ${gamesFilter.map((game) => scoreFilterButton(game, game === "all" ? "All Games" : game)).join("")}
      </div>
      <div class="grid-two">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Game</th>
                <th>Record</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              ${filteredScores
                .map(
                  (player, index) => `
                    <tr>
                      <td><span class="rank ${rankClass(index)}">#${index + 1}</span></td>
                      <td>
                        <strong>${player.name}</strong><br />
                        <span class="muted">${player.email}</span>
                      </td>
                      <td>${player.game}</td>
                      <td>${player.wins}W · ${player.losses}L · ${player.draws}D</td>
                      <td><strong>${player.points.toLocaleString()}</strong></td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="surface-card">
          <h3>Leaderboard Notes</h3>
          <p class="muted">The original site grouped scores by game and promoted the top players on the home page. This rebuild keeps that structure with clean mock data you can swap later for Firebase, Supabase, or your own API.</p>
          <div class="metric-list">
            <div class="metric"><span>Top score</span><strong>${filteredScores[0].points.toLocaleString()}</strong></div>
            <div class="metric"><span>Tracked players</span><strong>${filteredScores.length}</strong></div>
            <div class="metric"><span>Current filter</span><strong>${state.leaderboardFilter === "all" ? "All Games" : state.leaderboardFilter}</strong></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderChatPage() {
  const channel = channels.find((item) => item.id === state.chatChannel);
  return `
    <section class="section">
      <div class="page-header">
        <div>
          <h2>School Chat</h2>
          <p>Fast channels for game plans, club updates, and highlight drops</p>
        </div>
      </div>
      <div class="chat-layout">
        <aside class="chat-sidebar">
          <div class="section-heading">
            <div>
              <h2 style="font-size:1.2rem">Channels</h2>
              <p>New Chat</p>
            </div>
          </div>
          <div class="chat-channels">
            ${channels
              .map(
                (item) => `
                  <button class="chat-channel ${item.id === state.chatChannel ? "is-active" : ""}" data-channel="${item.id}">
                    <strong>${item.label}</strong><br />
                    <span>${item.locked ? "Read only" : "Open channel"}</span>
                  </button>
                `,
              )
              .join("")}
          </div>
        </aside>
        <div class="chat-main">
          <div class="chat-topbar">
            <div>
              <strong>${channel.label}</strong>
              <p class="muted">${channel.description}</p>
            </div>
            <span class="tag ${channel.locked ? "danger" : "secondary"}">${channel.locked ? "Admins Only" : "Open Chat"}</span>
          </div>
          <div class="messages">
            ${channel.messages
              .map(
                (message) => `
                  <article class="message ${message.own ? "is-own" : ""}">
                    <div class="avatar">${message.sender.slice(0, 1)}</div>
                    <div class="bubble">
                      <div class="bubble-head"><strong>${message.sender}</strong><span>${message.time}</span></div>
                      <p>${escapeHtml(message.text)}</p>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
          ${
            channel.locked
              ? `<div class="chat-compose"><div class="surface-card" style="width:100%;padding:16px;text-align:center">Only admins can send messages in this chat.</div></div>`
              : `
                <form class="chat-compose" data-chat-form>
                  <input class="input" placeholder="Message ${channel.label}" />
                  <button class="primary-button" type="submit">Send</button>
                </form>
              `
          }
        </div>
      </div>
    </section>
  `;
}

function renderAssistantPage() {
  return `
    <section class="section">
      <div class="page-header">
        <div>
          <h2>AI Assistant</h2>
          <p>Ask about games, sessions, scores, or get help with 6th-8th grade math, history, and English</p>
        </div>
      </div>
      <div class="assistant-layout">
        <aside class="assistant-sidebar">
          <div class="section-heading">
            <div>
              <h2 style="font-size:1.2rem">Quick Starts</h2>
              <p>Start Chatting</p>
            </div>
          </div>
          <div class="assistant-suggestions">
            ${assistantSuggestions
              .map(
                (item) => `
                  <button class="suggestion-card" data-assistant-prompt="${escapeAttribute(item.prompt)}">
                    <strong>${item.title}</strong>
                    <span>${item.prompt}</span>
                  </button>
                `,
              )
              .join("")}
          </div>
        </aside>
        <div class="assistant-main">
          <div class="assistant-topbar">
            <div>
              <strong>GameHub Assistant</strong>
              <p class="muted">Mocked locally in this GitHub version</p>
            </div>
            <span class="tag secondary">Ready</span>
          </div>
          <div class="assistant-feed">
            ${
              state.assistantMessages.length
                ? state.assistantMessages
                    .map(
                      (item) => `
                        <div class="assistant-bubble ${item.role === "user" ? "user" : ""}">
                          <p>${escapeHtml(item.content)}</p>
                        </div>
                      `,
                    )
                    .join("")
                : `
                  <div class="assistant-welcome">
                    <div class="avatar" style="width:64px;height:64px;font-size:1.3rem">AI</div>
                    <h3 style="margin:0">GameHub Assistant</h3>
                    <p class="muted" style="max-width:520px">Ask me about games, sessions, scores, or get help with 6th-8th grade math, history, and English!</p>
                    <button class="primary-button" data-assistant-prompt="${escapeAttribute(assistantSuggestions[0].prompt)}">Start Chatting</button>
                  </div>
                `
            }
          </div>
          <form class="assistant-compose" data-assistant-form>
            <input class="input" placeholder="Ask about games, math, history, English..." />
            <button class="primary-button" type="submit">Send</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderSessionCard(session) {
  const tagClass =
    session.status === "Live" ? "secondary" : session.status === "Completed" ? "" : "gold";
  return `
    <article class="session-card">
      <div class="meta-row">
        <h3>${session.gameTitle}</h3>
        <span class="tag ${tagClass}">${session.status === "Live" ? "🔴 Live" : session.status}</span>
      </div>
      <p class="muted">Hosted by ${session.hostName}</p>
      <div class="metric-list">
        <div class="metric"><span>Date</span><span>${session.scheduled}</span></div>
        <div class="metric"><span>Players</span><span>${session.players}/${session.maxPlayers}</span></div>
      </div>
      <p class="muted">${session.notes}</p>
      <div class="section-actions">
        ${
          session.status === "Completed"
            ? `<button class="ghost-button" type="button">View Recap</button>`
            : session.joined
              ? `<button class="ghost-button" type="button">You've joined this session</button>`
              : `<button class="primary-button" type="button">Join Session</button>`
        }
      </div>
    </article>
  `;
}

function renderGameCard(game) {
  return `
    <article class="game-card">
      <div class="game-cover">
        <img src="${game.cover}" alt="${game.title}" loading="lazy" />
      </div>
      <div class="tag-row">
        <span class="tag">${game.genre}</span>
        ${game.platform.map((platform) => `<span class="tag secondary">${platform}</span>`).join("")}
      </div>
      <h3>${game.title}</h3>
      <p class="muted">${game.description}</p>
      <div class="metric-list">
        <div class="metric"><span>Party Size</span><span>${game.players}</span></div>
      </div>
      <div class="section-actions">
        <button class="primary-button" type="button">Open Game</button>
        <button class="ghost-button" type="button">Add to Sessions</button>
      </div>
    </article>
  `;
}

function renderSessionModal() {
  return `
    <div class="modal-backdrop">
      <div class="modal">
        <h3>Create Session</h3>
        <p>Rebuilt from the original Base44 flow. This demo saves locally only in the UI.</p>
        <form class="form-grid" data-session-form>
          <div class="form-row">
            <label>Game *</label>
            <select class="select" required>
              <option value="">Select a game</option>
              ${games.map((game) => `<option value="${game.id}">${game.title}</option>`).join("")}
            </select>
          </div>
          <div class="form-row">
            <label>Date & Time *</label>
            <input class="input" type="datetime-local" required />
          </div>
          <div class="form-row">
            <label>Max Players</label>
            <input class="input" type="number" min="2" max="64" placeholder="10" />
          </div>
          <div class="form-row">
            <label>Notes</label>
            <textarea class="textarea" rows="4" placeholder="Any details for the session..."></textarea>
          </div>
          <div class="modal-actions">
            <button class="ghost-button" type="button" data-close-modal>Cancel</button>
            <button class="primary-button" type="submit">Create Session</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function submitAssistantPrompt(text) {
  state.assistantMessages.push({ role: "user", content: text });
  state.assistantMessages.push({ role: "assistant", content: assistantReply(text) });
  render();
}

function assistantReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("weekly") || lower.includes("plan")) {
    return "Try a simple split: two focused homework blocks on weekdays, one short practice session after each block, and longer squad play on Friday or Saturday. Keep one night completely off so gaming still feels fun.";
  }
  if (lower.includes("leaderboard") || lower.includes("climb")) {
    return "Climb steadily by picking one main game, joining scheduled sessions consistently, reviewing losses, and focusing on a small set of skills each week instead of chasing every mode.";
  }
  if (lower.includes("revolution") || lower.includes("history")) {
    return "The American Revolution was when the thirteen colonies fought for independence from Britain. A simple way to remember it is taxes, protests, battles, and then a new country.";
  }
  return "A full AI backend was part of the original app, but this GitHub version uses local mock replies. You can swap this with OpenAI, Firebase Functions, Supabase Edge Functions, or any API when you’re ready.";
}

function topLeaderboardPlayers() {
  return [...scores].sort((a, b) => b.points - a.points);
}

function navLink(page, label) {
  return `<a href="#${page}" class="nav-link ${state.page === page ? "is-active" : ""}" data-page="${page}">${label}</a>`;
}

function sessionFilterButton(value, label) {
  return `<button class="pill-button ${state.sessionFilter === value ? "is-active" : ""}" data-session-filter="${value}">${label}</button>`;
}

function scoreFilterButton(value, label) {
  return `<button class="pill-button ${state.leaderboardFilter === value ? "is-active" : ""}" data-score-filter="${value}">${label}</button>`;
}

function statCard(value, label) {
  return `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`;
}

function rankClass(index) {
  if (index === 0) return "gold";
  if (index === 1) return "silver";
  if (index === 2) return "bronze";
  return "";
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
