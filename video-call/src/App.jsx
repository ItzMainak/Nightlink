import { useState } from 'react'
import './App.css'
import Call from './Call'
function App() {
  const [roomCode, setRoomCode] = useState('')
  const [joinCode, setJoinCode] = useState(
  new URLSearchParams(window.location.search).get('room') || ''
)
  const [notice, setNotice] = useState('')
  const [activeRoom, setActiveRoom] = useState(
  () =>
    new URLSearchParams(window.location.search)
      .get('room')
      ?.trim()
      .toUpperCase() || ''
)
function createRoom() {
  const code = crypto.randomUUID()
    .replace(/-/g, '')
    .substring(0, 8)
    .toUpperCase()

  setRoomCode(code)
  setNotice('Room created. Share the link with your brother.')
}
async function shareRoom() {
  const link =
    `${window.location.origin}${window.location.pathname}?room=${roomCode}`

  try {
    await navigator.clipboard.writeText(link)
    setNotice('Room link copied! Send it to your brother.')
  } catch {
    setNotice(`Copy this link: ${link}`)
  }
}

function joinRoom(event) {
  event.preventDefault()

  const code = joinCode.trim().toUpperCase()

  if (!code) {
    setNotice('Please enter a room code.')
    return
  }

  setActiveRoom(code)
}
if (activeRoom) {
  return (
    <Call
      roomId={activeRoom}
      onLeave={() => {
        setActiveRoom('')
        setRoomCode('')
        setJoinCode('')
        window.history.replaceState(
          {},
          '',
          window.location.pathname
        )
      }}
    />
  )
}
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          NIGHTLINK<span>.</span>
        </div>
        <div className="private-tag">
          <span className="online-dot"></span>
          PRIVATE SPACE
        </div>
      </header>

      <main className="home">
        <section className="welcome">
        

          <h1>
  Good conversations.
  <br />
  <span>Better connections.</span>
</h1>

<p className="description">
  Stay connected, even in the darkest nights.
  <br />
  Your own little corner of the internet.
  <br />
  Just you, your brother, and a good conversation.
</p>
        </section>
        <section className="room-section">

          <div className="room-card">
            <div className="room-icon">＋</div>

            <h2>Start a conversation</h2>

            <p>Create your own private room.</p>

            <button
              className="create-button"
              onClick={createRoom}
            >
              Create a room →
            </button>

            {roomCode && (
              <div className="room-code">
                <span>Your room code</span>
                <strong>{roomCode}</strong>
                <button
  type="button"
  className="join-button"
  onClick={shareRoom}
>
  Copy room link
</button>
<button
  type="button"
  className="join-button"
  onClick={() => setActiveRoom(roomCode)}
>
  Open room
</button>
              </div>
            )}
          </div>

          <div className="room-card">
            <div className="room-icon">↗</div>

            <h2>Join your brother</h2>

            <p>Already have a room code? Enter it here.</p>

            <form onSubmit={joinRoom}>
              <input
                placeholder="Enter room code"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
              />

              <button type="submit" className="join-button">
                Join room
              </button>
            </form>
          </div>

          {notice && (
            <p className="notice">{notice}</p>
          )}

        </section>
      </main>
    </div>
  ) 
}

export default App
                        